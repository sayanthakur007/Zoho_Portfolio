import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CircleAlert, CircleCheck } from "lucide-react";
import { getProject, projects } from "../data/projects";
import { usePageMeta } from "../hooks/usePageMeta";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";
import { GithubIcon } from "../components/BrandIcons";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);

  usePageMeta(
    project ? project.title : "Project not found",
    project ? project.tagline : "This project does not exist."
  );

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 pb-20 pt-32 text-center sm:px-6">
        <h1 className="font-display text-3xl font-extrabold text-[var(--text)]">Project not found</h1>
        <p className="mt-3 text-[var(--muted)]">That slug doesn&apos;t match any case study.</p>
        <Link to="/projects" className="btn-primary mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold">
          <ArrowLeft size={16} /> Back to projects
        </Link>
      </div>
    );
  }

  const related = projects.filter((p: any) => p.slug !== project.slug && p.category === project.category).slice(0, 2);
  const fallbackRelated = related.length
    ? related
    : projects.filter((p: any) => p.slug !== project.slug).slice(0, 2);

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-28 sm:px-6">
      <Reveal>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-bold hover:underline underline-offset-4"
          style={{ color: "var(--primary)" }}
        >
          <ArrowLeft size={16} /> All projects
        </Link>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span
            className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em]"
            style={{ background: "var(--primary)", color: "var(--btn-primary-text)" }}
          >
            {project.category}
          </span>
          <span className="text-[13px] font-medium text-[var(--faint)]">{project.year}</span>
          <span className="text-[13px] text-[var(--faint)]">·</span>
          <span className="text-[13px] font-medium text-[var(--muted)]">{project.role}</span>
        </div>
        <h1 className="font-display mt-3 text-3xl font-extrabold leading-tight text-[var(--text)] sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-[var(--muted)]">{project.tagline}</p>

        {project.highlights && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.highlights.map((h: string) => (
              <li key={h} className="t-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold">
                <CircleCheck size={14} /> {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold"
            >
              <GithubIcon size={16} /> View on GitHub <ArrowUpRight size={15} />
            </a>
          )}
          {project.links?.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold"
            >
              Live demo <ArrowUpRight size={15} />
            </a>
          )}
          {!project.links?.github && !project.links?.demo && (
            <span className="t-chip rounded-full px-4 py-2 text-[13px] font-semibold">
              Zoho implementation — walkthrough available on request
            </span>
          )}
        </div>
      </Reveal>

      <div className="mt-10 space-y-5">
        <Reveal>
          <section className="t-card rounded-2xl p-6 sm:p-7" aria-label="Problem">
            <h2 className="font-display text-lg font-bold text-[var(--text)]">The problem</h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--muted)]">{project.problem}</p>
          </section>
        </Reveal>
        <Reveal>
          <section className="t-card rounded-2xl p-6 sm:p-7" aria-label="What I built">
            <h2 className="font-display text-lg font-bold text-[var(--text)]">What I built</h2>
            <ul className="mt-3 space-y-2.5">
              {project.whatBuilt.map((w: string, i: number) => (
                <li key={i} className="flex gap-2.5 text-[14px] leading-relaxed text-[var(--muted)]">
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
                    style={{ background: "var(--chip)", color: "var(--chip-text)" }}
                  >
                    {i + 1}
                  </span>
                  {w}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
        <Reveal>
          <section className="t-card rounded-2xl p-6 sm:p-7" aria-label="Tech used">
            <h2 className="font-display text-lg font-bold text-[var(--text)]">Tech used</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((t: string) => (
                <li key={t} className="t-chip rounded-full px-3.5 py-1.5 text-[13px] font-semibold">
                  {t}
                </li>
              ))}
            </ul>
            {project.note && (
              <p className="mt-4 flex gap-2 rounded-xl border t-line bg-[var(--bg-section)] p-4 text-[13px] leading-relaxed text-[var(--muted)]">
                <CircleAlert size={16} className="mt-0.5 shrink-0" />
                {project.note}
              </p>
            )}
          </section>
        </Reveal>
      </div>

      <div className="mt-12">
        <h2 className="font-display text-xl font-bold text-[var(--text)]">Keep exploring</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {fallbackRelated.map((p: any) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
