import { ArrowRight } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { profile } from "../../content/site";
import { ui } from "../../content/ui";
import { useLocale } from "../../i18n/context";
import type { L } from "../../i18n/locale";
import { cn } from "../../lib/cn";

type Field = "name" | "email" | "message";
type Values = Record<Field, string>;
type Status = { type: "idle" | "submitting" | "success" | "error"; message: L | null };

const empty: Values = { name: "", email: "", message: "" };
const idle: Status = { type: "idle", message: null };

const validate = (values: Values) => {
  const errors: Partial<Record<Field, L>> = {};
  if (values.name.trim().length < 2) errors.name = ui.contact.errName;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = ui.contact.errEmail;
  if (values.message.trim().length < 10) errors.message = ui.contact.errMessage;
  return errors;
};

const fields: { name: Field; label: L; type?: string; autoComplete?: string; placeholder: L }[] = [
  { name: "name", label: ui.contact.name, autoComplete: "name", placeholder: ui.contact.namePlaceholder },
  { name: "email", label: ui.contact.email, type: "email", autoComplete: "email", placeholder: { en: "you@company.com", ar: "you@company.com" } },
];

export const ContactForm = () => {
  const { t } = useLocale();
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, L>>>({});
  const [status, setStatus] = useState<Status>(idle);
  const submitting = status.type === "submitting";

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = event.target.name as Field;
    setValues((current) => ({ ...current, [name]: event.target.value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (status.type !== "idle" && !submitting) setStatus(idle);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = (Object.keys(found) as Field[])[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    const { VITE_EMAILJS_SERVICE_ID: service, VITE_EMAILJS_TEMPLATE_ID: template, VITE_EMAILJS_PUBLIC_KEY: key } = import.meta.env;
    if (!service || !template || !key) {
      setStatus({ type: "error", message: ui.contact.notConfigured });
      return;
    }

    setStatus({ type: "submitting", message: ui.contact.sendingStatus });
    try {
      // The email SDK is only downloaded when someone actually sends a message.
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(service, template, {
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
        title: `Message from ${values.name.trim()}`,
      }, key);
      setValues(empty);
      setStatus({ type: "success", message: ui.contact.success });
    } catch {
      setStatus({ type: "error", message: ui.contact.failure });
    }
  };

  const inputClass = (field: Field) =>
    cn(
      "mt-3 w-full border-0 border-b bg-transparent px-0 py-3 text-lg text-fg placeholder:text-muted/50 transition-colors focus:outline-none focus:ring-0 disabled:opacity-60",
      errors[field] ? "border-red-400" : "border-line-strong hover:border-fg/40 focus:border-signal",
    );

  return (
    <form onSubmit={onSubmit} noValidate aria-busy={submitting} className="space-y-9">
      <div className="grid gap-9 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={`contact-${field.name}`} className="eyebrow text-fg">{t(field.label)} <span className="text-muted">{t(ui.contact.required)}</span></label>
            <input
              id={`contact-${field.name}`}
              name={field.name}
              type={field.type ?? "text"}
              autoComplete={field.autoComplete}
              placeholder={t(field.placeholder)}
              value={values[field.name]}
              onChange={onChange}
              disabled={submitting}
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={errors[field.name] ? `contact-${field.name}-error` : undefined}
              required
              dir={field.name === "email" ? "ltr" : undefined}
              className={inputClass(field.name)}
            />
            {errors[field.name] && <p id={`contact-${field.name}-error`} className="mt-2 text-sm text-red-300">{t(errors[field.name]!)}</p>}
          </div>
        ))}
      </div>
      <div>
        <label htmlFor="contact-message" className="eyebrow text-fg">{t(ui.contact.message)} <span className="text-muted">{t(ui.contact.required)}</span></label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder={t(ui.contact.messagePlaceholder)}
          value={values.message}
          onChange={onChange}
          disabled={submitting}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          required
          className={cn(inputClass("message"), "resize-y")}
        />
        {errors.message && <p id="contact-message-error" className="mt-2 text-sm text-red-300">{t(errors.message)}</p>}
      </div>
      <div className="flex flex-col-reverse items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p role="status" aria-live="polite" className={cn("min-h-6 max-w-md text-sm leading-6", status.type === "success" ? "text-signal" : status.type === "error" ? "text-red-300" : "text-muted")}>
          {status.message && t(status.message)}
          {status.type === "error" && <> <a href={`mailto:${profile.email}`} className="font-semibold text-fg underline underline-offset-4">{t(ui.contact.direct)}</a></>}
        </p>
        <button type="submit" disabled={submitting} className="btn-signal group w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
          {t(submitting ? ui.contact.sending : ui.contact.send)}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
};
