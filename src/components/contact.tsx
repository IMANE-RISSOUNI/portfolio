import type { Profile } from "@/lib/schemas";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ContactForm } from "./contact-form";
import { CvLink } from "./cv-link";

export function Contact({
  email,
  links,
  text,
}: Pick<Profile, "email" | "links"> & { text: Dictionary }) {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <h2 id="contact-title">{text.contactHeading}</h2>
      <div className="contact-layout">
        <div className="contact-copy">
          <p className="contact-invitation">{text.contactForm.invitation}</p>
          <p>{text.contactForm.intro}</p>
          <div className="contact-links">
            <a href={`mailto:${email}`} className="accent-link email">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <path d="m3 6 9 7 9-7" />
              </svg>
              {email}
            </a>
            <div className="actions">
              <a className="button" href={links.github}>
                {text.github}
              </a>
              <a className="button" href={links.linkedin}>
                {text.nav.linkedin}
              </a>
              <CvLink href={links.cv} label={text.hero.resume} />
            </div>
          </div>
        </div>
        <ContactForm email={email} text={text.contactForm} />
      </div>
    </section>
  );
}
