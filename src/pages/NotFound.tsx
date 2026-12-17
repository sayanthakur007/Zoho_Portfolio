import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta("Page not found", "The page you requested does not exist.");
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 pt-24 text-center sm:px-6">
      <p
        className="font-display text-7xl font-extrabold"
        style={{ color: "var(--primary)" }}
        aria-hidden="true"
      >
        404
      </p>
      <h1 className="font-display mt-3 text-2xl font-bold text-[var(--text)]">
        This page wandered off like an unassigned lead.
      </h1>
      <p className="mt-3 text-[15px] text-[var(--muted)]">
        No workflow can route it back — but I can. Head home or browse the case studies.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold">
          <Home size={16} /> Go home
        </Link>
        <Link to="/projects" className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold">
          <ArrowLeft size={16} /> View projects
        </Link>
      </div>
    </div>
  );
}
