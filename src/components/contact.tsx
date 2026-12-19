import type { Profile } from "@/lib/schemas";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ContactForm } from "./contact-form";

const icons = {
  email: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  github: (
    <>
      <path d="m8 7-2-2v4c-1 1-2 2-2 4 0 4 3 6 8 6s8-2 8-6c0-2-1-3-2-4V5l-3 2a13 13 0 0 0-7 0Z" />
      <path d="M10 19v3m4-3v3" />
    </>
  ),
  linkedin: (
    <text
      x="2"
      y="19"
      fontFamily="Arial,sans-serif"
      fontWeight="bold"
      fontSize="21"
      fill="currentColor"
      stroke="none"
    >
      in
    </text>
  ),
  cv: <path d="M12 3v12m-5-5 5 5 5-5M3 16v4h18v-4" />,
};

export function Contact({
  email,
  links,
  text,
}: Pick<Profile, "email" | "links"> & { text: Dictionary }) {
  const contacts = [
    {
      icon: "email",
      label: text.contactForm.email,
      detail: email,
      href: `mailto:${email}`,
    },
    {
      icon: "github",
      label: text.github,
      detail: links.github.replace(/^https?:\/\/(www\.)?/, ""),
      href: links.github,
    },
    {
      icon: "linkedin",
      label: text.nav.linkedin,
      detail: links.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
      href: links.linkedin,
    },
    {
      icon: "cv",
      label: text.contactForm.cvLabel,
      detail: text.contactForm.cvDetail,
      href: links.cv,
    },
  ] as const;
  return (
    <section
      id="contact"
      className="contact-layout"
      aria-labelledby="contact-title"
    >
      <div className="contact-copy">
        <h2 id="contact-title">{text.contactHeading}</h2>
        <p>{text.contactForm.intro}</p>
        <ul className="contact-links">
          {contacts.map(({ icon, label, detail, href }) => (
            <li key={icon}>
              <a href={href} download={icon === "cv" || undefined}>
                <span className="contact-icon">
                  <svg
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    {icons[icon]}
                  </svg>
                </span>
                <span>
                  <strong>{label}</strong>
                  <small>{detail}</small>
                </span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <ContactForm email={email} text={text.contactForm} />
    </section>
  );
}
