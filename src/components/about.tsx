import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Profile } from "@/lib/schemas";

export function About({
  profile,
  text,
}: {
  profile: Profile;
  text: Dictionary;
}) {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <h2 id="about-title">{text.nav.about}</h2>
      <div>
        <p lang="en">{profile.bio}</p>
        <small>
          {text.about.basedIn} {profile.location}
        </small>
      </div>
    </section>
  );
}
