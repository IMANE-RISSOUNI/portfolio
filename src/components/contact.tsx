import type { Profile } from "@/lib/schemas";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { CvLink } from "./cv-link";

export function Contact({
  email,
  links,
  text,
}: Pick<Profile, "email" | "links"> & { text: Dictionary }) {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <h2 id="contact-title">{text.contactHeading}</h2>
      <a href={`mailto:${email}`} className="accent-link email">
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
    </section>
  );
}
