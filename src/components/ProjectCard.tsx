import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./BrandIcons";

function categoryStyle(cat: string) {
  if (cat === "zoho")
    return { label: "Zoho", bg: "var(--primary)", color: "var(--btn-primary-text)" };
  return { label: "Web", bg: "transparent", color: "var(--primary)", border: "1px solid var(--primary)" };
}

export default function ProjectCard({ project }: { project: any }) {
  const cat = categoryStyle(project.category);
  return (
    <article className="t-card t-card-hover flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2">
          <span
            className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em]"
            style={{ background: cat.bg, color: cat.color, border: (cat as any).border }}
          >
            {cat.label}
          </span>
          {project.year && (
            <span className="text-xs font-medium text-[var(--faint)]">{project.year}</span>
          )}
        </div>

        <h3 className="font-display mt-3 text-lg font-bold leading-snug text-[var(--text)]">
          <Link to={`/projects/${project.slug}`} className="hover:underline underline-offset-4">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{project.tagline}</p>

        {project.highlights && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Key highlights">
            {project.highlights.slice(0, 4).map((h: string) => (
              <li
                key={h}
                className="t-chip rounded-full px-2.5 py-1 text-[11px] font-semibold"
              >
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t: string) => (
            <span key={t} className="text-[12px] font-medium text-[var(--faint)]">
              {t}
              <span aria-hidden="true"> · </span>
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="text-[12px] font-medium text-[var(--faint)]">
              +{project.tech.length - 4} more
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center gap-3 pt-6">
          <Link
            to={`/projects/${project.slug}`}
            className="btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-bold"
            aria-label={`View details of ${project.title}`}
          >
            Case study <ArrowRight size={15} />
          </Link>
          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-bold"
              aria-label={`${project.title} on GitHub`}
            >
              <GithubIcon size={15} /> Code <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
