import { Cloud, Database, Monitor, Plug, Sparkles } from "lucide-react";
import { automationSkills, skillGroups } from "../data/skills";
import { usePageMeta } from "../hooks/usePageMeta";
import Reveal from "../components/Reveal";

const icons: Record<string, any> = {
  Cloud,
  Monitor,
  Plug,
  Database,
};

export default function Skills() {
  usePageMeta(
    "Skills",
    "Sayan Thakur skills — Zoho Ecosystem, Frontend, Development & Integration, Database & Reporting, plus CRM automation."
  );

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6">
      <Reveal>
        <p className="text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--primary)" }}>
          Skills
        </p>
        <h1 className="font-display mt-2 max-w-2xl text-3xl font-extrabold text-[var(--text)] sm:text-4xl">
          Grouped the way hiring managers scan.
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--muted)]">
          No percentage bars — just what I use, where I used it, and the automation layer that ties it together.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {skillGroups.map((g: any, i: number) => {
          const Icon = icons[g.icon] || Sparkles;
          return (
            <Reveal key={g.id} delay={(i % 2) * 0.07} className="h-full">
              <article className="t-card flex h-full flex-col rounded-2xl p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{ background: "var(--primary)", color: "var(--btn-primary-text)" }}
                  >
                    <Icon size={22} />
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-bold text-[var(--text)]">{g.title}</h2>
                    <p className="text-[12px] font-semibold text-[var(--faint)]">
                      {g.skills.length} skills
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{g.blurb}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${g.title} skills`}>
                  {g.skills.map((s: string) => (
                    <li
                      key={s}
                      className="t-chip rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-transform hover:-translate-y-0.5"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-6">
        <article
          className="rounded-2xl border p-6 sm:p-7"
          style={{ borderColor: "var(--primary)", background: "var(--bg-section)" }}
        >
          <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em]" style={{ color: "var(--primary)" }}>
            <Sparkles size={15} /> Automation & CRM layer
          </p>
          <h2 className="font-display mt-2 text-xl font-bold text-[var(--text)]">
            The glue between Zoho apps
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {automationSkills.map((s: string) => (
              <li
                key={s}
                className="rounded-full px-3.5 py-1.5 text-[13px] font-bold"
                style={{ background: "var(--primary)", color: "var(--btn-primary-text)" }}
              >
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
            Used across DidaPress (lead scoring + nurture), the Service Request System (SLA +
            escalation) and Hope Bridge (Blueprint + e-sign) — see the case studies on the Projects page.
          </p>
        </article>
      </Reveal>
    </div>
  );
}
