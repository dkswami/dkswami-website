import { Section } from "@/components/section";
import { contact, person } from "@/content/site";

const profileLabels: Record<keyof typeof person.profiles, string> = {
  linkedin: "LinkedIn",
  github: "GitHub",
  youtube: "YouTube",
  instagram: "Instagram",
  x: "X",
};

/**
 * Only verified channels render. Unset email and profile fields are omitted,
 * and when nothing is set a neutral pending line is shown instead.
 */
export function Contact() {
  const profiles = (
    Object.keys(profileLabels) as (keyof typeof profileLabels)[]
  ).flatMap((key) => {
    const url = person.profiles[key];
    return url ? [{ key, label: profileLabels[key], url }] : [];
  });
  const hasChannels = Boolean(person.email) || profiles.length > 0;

  return (
    <Section id="contact" index="05" eyebrow={contact.eyebrow} title={contact.title}>
      <div className="reveal grid gap-12 md:grid-cols-12 md:gap-x-10">
        <p className="text-lg text-paper/90 md:col-span-5">{contact.intro}</p>

        <div className="md:col-span-6 md:col-start-7">
          {hasChannels ? (
            <ul className="divide-y divide-line border-y border-line">
              {person.email ? (
                <li>
                  <a
                    href={`mailto:${person.email}`}
                    className="flex min-h-12 items-center justify-between py-3 font-display text-2xl text-paper transition-colors hover:text-amber md:text-3xl"
                  >
                    {person.email}
                  </a>
                </li>
              ) : null}
              {profiles.map((profile) => (
                <li key={profile.key}>
                  <a
                    href={profile.url}
                    rel="me noopener noreferrer"
                    className="flex min-h-12 items-center justify-between py-3 font-mono text-sm uppercase tracking-[0.14em] text-paper transition-colors hover:text-amber"
                  >
                    {profile.label}
                    <span aria-hidden="true" className="text-muted">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="border-y border-line py-6 text-muted">{contact.pending}</p>
          )}
        </div>
      </div>
    </Section>
  );
}
