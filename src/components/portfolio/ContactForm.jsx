import { useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowRight } from "lucide-react";

const CONTACT_EMAIL = "an2900234@gmail.com";
const initialFormData = { name: "", email: "", message: "" };
const initialStatus = { type: "idle", message: "" };

const validateForm = (formData) => {
  const errors = {};
  const name = formData.name.trim();
  const email = formData.email.trim();
  const message = formData.message.trim();

  if (name.length < 2) errors.name = "Enter at least 2 characters for your name.";
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";
  if (message.length < 10) errors.message = "Enter a message of at least 10 characters.";

  return errors;
};

const ContactForm = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [formErrors, setFormErrors] = useState({});
  const [status, setStatus] = useState(initialStatus);
  const isSubmitting = status.type === "submitting";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setFormErrors((current) => ({ ...current, [name]: undefined }));
    if (status.type !== "idle") setStatus(initialStatus);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const errors = validateForm(formData);
    setFormErrors(errors);
    setStatus(initialStatus);
    if (Object.keys(errors).length > 0) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({ type: "error", message: "The form is not configured right now. Please use the direct email link." });
      return;
    }

    setStatus({ type: "submitting", message: "Sending your message…" });

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          title: `Message from ${formData.name.trim()}`,
        },
        publicKey,
      );
      setFormData(initialFormData);
      setStatus({ type: "success", message: "Message sent. I’ll get back to you as soon as I can." });
    } catch {
      setStatus({ type: "error", message: "The message could not be sent. Please try again or use the direct email link." });
    }
  };

  const fieldClass = "mt-3 w-full rounded-md border border-portfolio-border bg-white/[0.025] px-4 py-3.5 text-base text-portfolio-text placeholder:text-portfolio-muted/55 transition-colors hover:border-white/15 focus:border-portfolio-primary focus:outline-none focus:ring-2 focus:ring-portfolio-primary/20 disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <form onSubmit={handleSubmit} noValidate aria-busy={isSubmitting}>
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.15em] text-portfolio-text">
            Name <span className="text-portfolio-muted">(required)</span>
          </label>
          <input id="contact-name" type="text" name="name" autoComplete="name" placeholder="Your name" value={formData.name} onChange={handleChange} disabled={isSubmitting} aria-invalid={Boolean(formErrors.name)} aria-describedby={formErrors.name ? "name-error" : undefined} className={fieldClass} required />
          {formErrors.name && <p id="name-error" className="mt-2 text-sm leading-6 text-red-300"><span className="font-semibold">Error:</span> {formErrors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.15em] text-portfolio-text">
            Email <span className="text-portfolio-muted">(required)</span>
          </label>
          <input id="contact-email" type="email" name="email" autoComplete="email" inputMode="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} disabled={isSubmitting} aria-invalid={Boolean(formErrors.email)} aria-describedby={formErrors.email ? "email-error" : undefined} className={fieldClass} required />
          {formErrors.email && <p id="email-error" className="mt-2 text-sm leading-6 text-red-300"><span className="font-semibold">Error:</span> {formErrors.email}</p>}
        </div>
      </div>

      <div className="mt-7">
        <label htmlFor="contact-message" className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.15em] text-portfolio-text">
          Message <span className="text-portfolio-muted">(required)</span>
        </label>
        <textarea id="contact-message" name="message" placeholder="Tell me about the product, role, or collaboration." value={formData.message} onChange={handleChange} disabled={isSubmitting} aria-invalid={Boolean(formErrors.message)} aria-describedby={formErrors.message ? "message-error" : undefined} className={`${fieldClass} min-h-44 resize-y`} required />
        {formErrors.message && <p id="message-error" className="mt-2 text-sm leading-6 text-red-300"><span className="font-semibold">Error:</span> {formErrors.message}</p>}
      </div>

      <div className="mt-7 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <div role="status" aria-live="polite" aria-atomic="true" className={`min-h-6 max-w-md text-sm leading-6 ${status.type === "success" ? "text-portfolio-primary" : status.type === "error" ? "text-red-300" : "text-portfolio-muted"}`}>
          {status.message}
          {status.type === "error" && <> <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline decoration-portfolio-primary/50 underline-offset-4 hover:text-portfolio-text">Email me directly.</a></>}
        </div>
        <button type="submit" disabled={isSubmitting} className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-3 rounded-md bg-portfolio-primary px-6 text-sm font-bold text-[#0d1117] transition duration-200 hover:-translate-y-0.5 hover:bg-[#a5d5ce] active:translate-y-0 disabled:cursor-not-allowed disabled:translate-y-0 disabled:opacity-60 sm:w-auto">
          {isSubmitting ? "Sending…" : "Send Message"}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
