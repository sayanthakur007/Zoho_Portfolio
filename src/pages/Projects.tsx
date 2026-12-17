import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { projectCategories, projects } from "../data/projects";
import { usePageMeta } from "../hooks/usePageMeta";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  usePageMeta(
    "Projects",
    "Sayan Thakur projects — 3 end-to-end Zoho builds (DidaPress, Ticketing, Hope Bridge) plus 6 web apps on GitHub."
  );
  const [params, setParams] = useSearchParams();
  const active = params.get("filter") || "all";
  const [filter, setFilter] = useState(
    projectCategories.some((c: any) => c.id === active) ? active : "all"
  );

  const list = useMemo(
    () => (filter === "all" ? projects : projects.filter((p: any) => p.category === filter)),
    [filter]
  );

  const pick = (id: string) => {
    setFilter(id);
    setParams(id === "all" ? {} : { filter: id }, { replace: true });
  };

  const zohoCount = projects.filter((p: any) => p.category === "zoho").length;
  const webCount = projects.filter((p: any) => p.category === "web").length;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6">
      <Reveal>
        <p className="text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--primary)" }}>
          Projects
        </p>
        <h1 className="font-display mt-2 text-3xl font-extrabold text-[var(--text)] sm:text-4xl">
          {zohoCount} Zoho builds · {webCount} web builds
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--muted)]">
          Every Zoho card opens a full case study — problem, what I built, tech used. Web cards link
          only to GitHub; nothing unverified is presented as fact.
        </p>
      </Reveal>

      <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {projectCategories.map((c: any) => {
          const isActive = filter === c.id;
          const count =
            c.id === "all" ? projects.length : projects.filter((p: any) => p.category === c.id).length;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => pick(c.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                isActive ? "" : "btn-ghost"
              }`}
              style={
                isActive
                  ? { background: "var(--primary)", color: "var(--btn-primary-text)" }
                  : undefined
              }
            >
              {c.label} <span className="opacity-70">({count})</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p: any, i: number) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.06} className="h-full">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8">
        <p className="rounded-2xl border t-line bg-[var(--bg-section)] p-5 text-[13px] leading-relaxed text-[var(--muted)]">
          <strong className="text-[var(--text)]">Honesty note for recruiters:</strong> web-project
          descriptions are kept conservative and link only to their GitHub repos. Items I
          couldn&apos;t verify from the README are marked <strong>TODO</strong> inside each case
          study — I&apos;d rather flag a gap than invent a feature.
        </p>
      </Reveal>
    </div>
  );
}
