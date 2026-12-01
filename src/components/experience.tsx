import type { Experience as Entry } from "@/lib/schemas";
import type { Dictionary } from "@/i18n/dictionaries/en";

function CareerEntry({ entry, present }: { entry: Entry; present: string }) {
  const { startYear, endYear, organization, role, description, location } =
    entry;
  return (
    <details>
      <summary>
        <span className="period">
          {startYear === endYear
            ? startYear
            : `${startYear} – ${endYear ?? present}`}
        </span>
        <span>
          <strong>{organization}</strong>
          <small lang="en">{role}</small>
        </span>
        <b aria-hidden="true">+</b>
      </summary>
      <p lang="en">
        {description} <em>{location}.</em>
      </p>
    </details>
  );
}

export function Experience({
  experiences,
  text,
}: {
  experiences: Entry[];
  text: Dictionary;
}) {
  const rows = (type: Entry["type"]) =>
    experiences
      .filter((entry) => entry.type === type)
      .map((entry) => (
        <CareerEntry
          key={entry.organization + entry.role + entry.startYear}
          entry={entry}
          present={text.present}
        />
      ));
  const education = rows("education");
  return (
    <section id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">{text.nav.experience}</h2>
      {rows("work")}
      {education.length > 0 && (
        <>
          <h3 className="education">{text.about.education}</h3>
          {education}
        </>
      )}
    </section>
  );
}
