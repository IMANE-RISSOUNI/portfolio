import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Profile } from "@/lib/schemas";
import { HeroIllustration } from "./hero-illustration";
import { CvLink } from "./cv-link";

export function Hero({
  profile,
  text,
}: {
  profile: Profile;
  text: Dictionary["hero"];
}) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="byline">{text.byline}</p>
        <h1 id="hero-title">{text.headline}</h1>
        <p className="hero-bio">
          {text.introduction.replace("{name}", profile.name.split(" ")[0])}
        </p>
        <div className="actions">
          <a className="button primary" href="#projects">
            {text.work} <span aria-hidden="true">↓</span>
          </a>
          <CvLink href={profile.links.cv} label={text.resume} />
        </div>
      </div>
      <HeroIllustration />
    </section>
  );
}
