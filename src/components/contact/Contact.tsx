import { m } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { profile } from "../../content/site";
import { useReveal } from "../../lib/motion";
import { SectionHeader } from "../ui/SectionHeader";
import { ContactForm } from "./ContactForm";

export const Contact = () => {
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
        index="06"
        label="Contact"
        title={<>Let’s build something <span className="accent-serif text-signal">precise.</span></>}
        lede="Hiring for a frontend role, or have a product that needs a careful interface? Send a message and let’s talk."
      />

      <div className="grid gap-16 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-20">
        <m.div {...reveal} className="space-y-8">
          <div>
            <p className="eyebrow">Email</p>
            <div className="mt-3 flex items-center gap-3">
              <a href={`mailto:${profile.email}`} className="link-underline break-all text-lg font-semibold sm:text-xl">{profile.email}</a>
              <button type="button" onClick={copyEmail} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-fg/40 hover:text-fg" aria-label={copied ? "Email copied" : "Copy email address"}>
                {copied ? <Check className="h-4 w-4 text-signal" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              </button>
            </div>
          </div>
          <ul className="border-t border-line">
            {[
              ["LinkedIn", profile.linkedin],
              ["GitHub", profile.github],
              ["Resume", profile.resumeUrl],
            ].map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="group flex min-h-16 items-center justify-between border-b border-line text-base font-semibold transition-colors hover:text-signal">
                  {label}
                  <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="eyebrow">{profile.location} · {profile.timezone}</p>
        </m.div>

        <m.div {...reveal}>
          <ContactForm />
        </m.div>
      </div>
    </section>
  );
};
