import { m } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { lazy, Suspense, useState } from "react";
import { profile, sections } from "../../content/site";
import { ui } from "../../content/ui";
import { useLocale } from "../../i18n/context";
import { useReveal } from "../../lib/motion";
import { AccentTitle, SectionHeader } from "../ui/SectionHeader";

// The form (validation, states, and later the email SDK) is off the critical path.
const ContactForm = lazy(() => import("./ContactForm").then((module) => ({ default: module.ContactForm })));

const index = sections.find((section) => section.id === "contact")!.index;

export const Contact = () => {
  const { t } = useLocale();
  const [copied, setCopied] = useState(false);
  const reveal = useReveal({ amount: 0.15 });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="container-x section-y">
      <SectionHeader
        id="contact"
        index={index}
        label={t(ui.contact.label)}
        title={<AccentTitle parts={ui.contact.title} accentClassName="text-signal" />}
        lede={t(ui.contact.lede)}
      />

      <div className="grid gap-16 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-20">
        <m.div {...reveal} className="space-y-8">
          <div>
            <p className="eyebrow">{t(ui.contact.email)}</p>
            <div className="mt-3 flex items-center gap-3">
              <a href={`mailto:${profile.email}`} className="link-underline break-all text-lg font-semibold sm:text-xl" dir="ltr">{profile.email}</a>
              <button type="button" onClick={copyEmail} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-fg/40 hover:text-fg" aria-label={t(copied ? ui.contact.copied : ui.contact.copy)}>
                {copied ? <Check className="h-4 w-4 text-signal" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              </button>
            </div>
          </div>
          <ul className="border-t border-line">
            {[
              ["LinkedIn", profile.linkedin],
              ["GitHub", profile.github],
              [t(ui.resume), profile.resumeUrl],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="group flex min-h-16 items-center justify-between border-b border-line text-base font-semibold transition-colors hover:text-signal">
                  {label}
                  <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="eyebrow">{t(profile.location)} · <span dir="ltr">{profile.timezone}</span></p>
        </m.div>

        <m.div {...reveal}>
          <Suspense fallback={<div className="min-h-[26rem]" aria-busy="true" />}>
            <ContactForm />
          </Suspense>
        </m.div>
      </div>
    </section>
  );
};
