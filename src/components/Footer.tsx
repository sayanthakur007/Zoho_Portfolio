import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { navLinks, profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="t-bg-section border-t t-line mt-0">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl font-display text-sm font-extrabold"
                style={{ background: "var(--primary)", color: "var(--btn-primary-text)" }}
              >
                {profile.initials}
              </span>
              <div>
                <p className="font-display font-bold text-[var(--text)]">{profile.name}</p>
                <p className="text-xs text-[var(--muted)]">{profile.shortTitle}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
              {profile.valueStatement}
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm text-[var(--muted)]">
              <MapPin size={15} /> {profile.location}
            </p>
            <div className="mt-4 flex gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="btn-ghost flex h-10 w-10 items-center justify-center rounded-full"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="btn-ghost flex h-10 w-10 items-center justify-center rounded-full"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="btn-ghost flex h-10 w-10 items-center justify-center rounded-full"
              >
                <Mail size={18} />
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                aria-label="Phone"
                className="btn-ghost flex h-10 w-10 items-center justify-center rounded-full"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l: any) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm font-medium text-[var(--muted)] hover:text-[var(--text)] hover:underline underline-offset-4"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="font-medium text-[var(--text)] hover:underline underline-offset-4 break-all"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="font-medium text-[var(--text)] hover:underline underline-offset-4"
                >
                  {profile.phoneDisplay}
                </a>
              </li>
              <li className="text-[var(--muted)]">{profile.availability}</li>
            </ul>
            <Link
              to="/contact"
              className="btn-primary mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold"
            >
              Hire me <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t t-line pt-6 text-xs text-[var(--faint)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind & Zoho-powered
            automation thinking.
          </p>
          <p>Barasat · Kolkata · Remote</p>
        </div>
      </div>
    </footer>
  );
}
