import { Award, Briefcase, GraduationCap, MapPin } from "lucide-react";
import { profile } from "../data/profile";
import { certifications, experience } from "../data/experience";
import { usePageMeta } from "../hooks/usePageMeta";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function About() {
  usePageMeta(
    "About",
    "About Sayan Thakur — Zoho Developer Trainee at TeckValley, CSBS graduate, experience timeline, education and certifications."
  );

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6">
      <Reveal>
        <p className="text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--primary)" }}>
          About
        </p>
        <h1 className="font-display mt-2 max-w-2xl text-3xl font-extrabold text-[var(--text)] sm:text-4xl">
          Techno-functional developer who speaks business <em className="not-italic" style={{ color: "var(--primary)" }}>and</em> Deluge.
        </h1>
        <p className="mt-5 max-w-3xl text-[16px] leading-relaxed text-[var(--muted)]">
          {profile.summary}
        </p>
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--muted)]">
          <span className="inline-flex items-center gap-1.5"><MapPin size={15} /> {profile.location}</span>
          <span className="inline-flex items-center gap-1.5"><GraduationCap size={16} /> {profile.education.degree} · {profile.education.period} · CGPA {profile.education.cgpa}</span>
        </p>
      </Reveal>

      {/* What I'm looking for */}
      <Reveal className="mt-8">
        <div className="t-card rounded-2xl p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="font-display font-bold text-[var(--text)]">What I&apos;m looking for</p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {profile.availability} — Zoho Developer, Zoho CRM Consultant or Techno-Functional Developer roles.
            </p>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2 sm:mt-0">
            {["Zoho Developer", "CRM Consultant", "Techno-Functional"].map((t) => (
              <li key={t} className="t-chip rounded-full px-3.5 py-1.5 text-[12px] font-bold">{t}</li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Experience */}
      <div className="mt-14">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          blurb="From business development to classroom to Zoho builds — each role taught me to translate needs into systems."
        />
        <div className="timeline-rail relative mt-8 space-y-5 pl-14">
          {experience.map((e: any, i: number) => (
            <Reveal key={e.id} delay={i * 0.06}>
              <article className="t-card relative rounded-2xl p-6">
                <span
                  className="absolute -left-14 top-6 flex h-10 w-10 items-center justify-center rounded-full border"
                  style={{ background: "var(--card)", borderColor: "var(--card-border)", color: "var(--primary)" }}
                  aria-hidden="true"
                >
                  <Briefcase size={17} />
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
                    style={{ background: "var(--chip)", color: "var(--chip-text)" }}
                  >
                    {e.type}
                  </span>
                  <span className="text-[13px] font-medium text-[var(--faint)]">{e.period}</span>
                </div>
                <h3 className="font-display mt-2.5 text-lg font-bold text-[var(--text)]">
                  {e.role} · {e.company}
                </h3>
                <ul className="mt-3 space-y-2">
                  {e.points.map((pt: string, j: number) => (
                    <li key={j} className="flex gap-2.5 text-[14px] leading-relaxed text-[var(--muted)]">
                      <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--primary)" }} />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {e.tags.map((t: string) => (
                    <span key={t} className="rounded-md bg-[var(--bg-section)] border t-line px-2.5 py-1 text-[12px] font-medium text-[var(--muted)]">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Education + Certifications */}
      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        <Reveal>
          <article className="t-card h-full rounded-2xl p-6">
            <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
              <GraduationCap size={16} /> Education
            </p>
            <h3 className="font-display mt-3 text-xl font-bold text-[var(--text)]">
              {profile.education.school}
            </h3>
            <p className="mt-1 text-sm font-medium text-[var(--text)]">{profile.education.degree}</p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {profile.education.period} · CGPA {profile.education.cgpa}
            </p>
            {profile.education.higherSecondary && (
              <div className="mt-4 border-t t-line pt-4">
                <p className="text-sm font-bold text-[var(--text)]">
                  {profile.education.higherSecondary.degree}
                </p>
                <p className="mt-0.5 text-sm text-[var(--muted)]">
                  {profile.education.higherSecondary.school} · {profile.education.higherSecondary.year} · {profile.education.higherSecondary.score}
                </p>
              </div>
            )}
            {profile.languages && (
              <div className="mt-4 border-t t-line pt-4">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
                  Languages
                </p>
                <p className="mt-1 text-sm text-[var(--text)]">
                  {profile.languages.join(", ")}
                </p>
              </div>
            )}
          </article>
        </Reveal>
        <Reveal delay={0.08}>
          <article className="t-card h-full rounded-2xl p-6">
            <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
              <Award size={16} /> Certifications & training
            </p>
            <ul className="mt-4 space-y-4">
              {certifications.map((c: any) => (
                <li key={c.id} className="flex gap-3">
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: "var(--chip)", color: "var(--chip-text)" }}>
                    <Award size={15} />
                  </span>
                  <div>
                    <p className="text-[14px] font-bold text-[var(--text)]">{c.title}</p>
                    <p className="text-[13px] text-[var(--muted)]">
                      {c.issuer}{c.year ? ` · ${c.year}` : ""}
                    </p>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-[var(--faint)]">{c.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </div>
  );
}
