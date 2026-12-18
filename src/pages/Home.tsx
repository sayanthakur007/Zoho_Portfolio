import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Download,
  Mail,
  MapPin,
  Workflow,
  Database,
  Code2,
  Cloud,
} from "lucide-react";
import { profile } from "../data/profile";
import { featuredProjects } from "../data/projects";
import { usePageMeta } from "../hooks/usePageMeta";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as any },
  }),
};

export default function Home() {
  usePageMeta(
    "Home",
    "Sayan Thakur — Zoho Developer & CRM Consultant. End-to-end Zoho CRM, Creator, Flow, Deluge automation + React frontend."
  );
  const reduce = useReducedMotion();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden" aria-label="Introduction">
        <div className="hero-grid-bg absolute inset-0" aria-hidden="true" />
        <div
          className="absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, var(--hero-glow-a), transparent)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <motion.div
                variants={fadeUp}
                initial={reduce ? undefined : "hidden"}
                animate="show"
                custom={0}
                className="inline-flex items-center gap-2 rounded-full border t-line bg-[var(--card)] px-3.5 py-1.5 text-[12px] font-bold"
                style={{ boxShadow: "var(--shadow)" }}
              >
                <span
                  className="relative flex h-2.5 w-2.5"
                  aria-hidden="true"
                >
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: "var(--primary)" }} />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: "var(--primary)" }} />
                </span>
                <span className="text-[var(--text)]">{profile.availabilityShort}</span>
                <span className="font-medium text-[var(--muted)]">· {profile.availability}</span>
              </motion.div>

              <motion.p
                variants={fadeUp}
                initial={reduce ? undefined : "hidden"}
                animate="show"
                custom={1}
                className="mt-5 text-[13px] font-bold uppercase tracking-[0.2em]"
                style={{ color: "var(--primary)" }}
              >
                {profile.shortTitle}
              </motion.p>
              <motion.h1
                variants={fadeUp}
                initial={reduce ? undefined : "hidden"}
                animate="show"
                custom={2}
                className="font-display mt-2 text-4xl font-extrabold leading-[1.05] text-[var(--text)] sm:text-5xl lg:text-[3.6rem]"
              >
                Hi, I&apos;m {profile.name}.
                <span className="block mt-2 text-[0.62em] font-bold leading-tight text-[var(--muted)]">
                  Zoho Developer turning process chaos into automation.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial={reduce ? undefined : "hidden"}
                animate="show"
                custom={3}
                className="mt-5 max-w-xl text-[16px] leading-relaxed text-[var(--muted)]"
              >
                {profile.valueStatement} CRM customisation, Deluge, Flow integrations and
                React frontends — built for recruiters to scan in 10 seconds and hiring
                managers to trust.
              </motion.p>

              <motion.div
                variants={fadeUp}
                initial={reduce ? undefined : "hidden"}
                animate="show"
                custom={4}
                className="mt-7 flex flex-wrap gap-3"
              >
                <Link
                  to="/projects"
                  className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                >
                  View Projects <ArrowRight size={17} />
                </Link>
                <a
                  href={profile.resumePath}
                  download="Sayan-Thakur-Resume.pdf"
                  className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                >
                  <Download size={17} /> Download Resume
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold underline-offset-4 hover:underline text-[var(--text)]"
                >
                  <Mail size={17} /> Contact Me
                </Link>
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial={reduce ? undefined : "hidden"}
                animate="show"
                custom={5}
                className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--muted)]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} /> {profile.location}
                </span>
                <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[var(--text)] hover:underline underline-offset-4">
                  <GithubIcon size={15} /> {profile.githubHandle}
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[var(--text)] hover:underline underline-offset-4">
                  <LinkedinIcon size={15} /> LinkedIn
                </a>
              </motion.div>
            </div>

            {/* Profile highlight card */}
            <motion.aside
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30, rotate: 1 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="t-card rounded-3xl p-6 sm:p-7"
              aria-label="Profile highlight"
            >
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--muted)]">
                  Profile highlight
                </p>
                <span
                  className="rounded-full px-2.5 py-1 text-[11px] font-bold"
                  style={{ background: "var(--primary)", color: "var(--btn-primary-text)" }}
                >
                  10-sec scan
                </span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span
                  className="font-display flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-extrabold"
                  style={{ background: "var(--chip)", color: "var(--chip-text)", border: "1px solid var(--card-border)" }}
                >
                  ST
                </span>
                <div>
                  <p className="font-display font-bold text-[var(--text)]">{profile.name}</p>
                  <p className="text-[13px] text-[var(--muted)]">
                    B.Tech CSBS · CGPA {profile.education.cgpa} · {profile.education.graduated}
                  </p>
                </div>
              </div>
              <ul className="mt-5 space-y-3 text-[14px]">
                <li className="flex gap-2.5">
                  <BadgeCheck size={18} className="mt-0.5 shrink-0" style={{ color: "var(--primary)" }} />
                  <span className="text-[var(--text)]"><strong>Zoho Developer</strong> <span className="text-[var(--muted)]">— CRM, Creator, Flow, Deluge, REST APIs</span></span>
                </li>
                <li className="flex gap-2.5">
                  <Workflow size={18} className="mt-0.5 shrink-0" style={{ color: "var(--primary)" }} />
                  <span className="text-[var(--text)]"><strong>DidaPress:</strong> <span className="text-[var(--muted)]">5 workflows, 5-email nurture, Fit/Intent ≥ 70</span></span>
                </li>
                <li className="flex gap-2.5">
                  <Database size={18} className="mt-0.5 shrink-0" style={{ color: "var(--primary)" }} />
                  <span className="text-[var(--text)]"><strong>Ticketing + SLA</strong> <span className="text-[var(--muted)]">— 6-form Creator app with escalation</span></span>
                </li>
                <li className="flex gap-2.5">
                  <Code2 size={18} className="mt-0.5 shrink-0" style={{ color: "var(--primary)" }} />
                  <span className="text-[var(--text)]"><strong>React frontend</strong> <span className="text-[var(--muted)]">— dashboards, landing pages, apps</span></span>
                </li>
              </ul>
              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <a href={profile.resumePath} download="Sayan-Thakur-Resume.pdf" className="btn-primary rounded-xl px-4 py-2.5 text-center text-[13px] font-bold">
                  Resume PDF
                </a>
                <Link to="/contact" className="btn-ghost rounded-xl px-4 py-2.5 text-center text-[13px] font-bold">
                  Contact
                </Link>
              </div>
            </motion.aside>
          </div>

          {/* Stats */}
          <dl className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {profile.heroStats.map((s: any, i: number) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div className="t-card rounded-2xl px-5 py-4 text-center sm:text-left">
                  <dt className="order-2 mt-1 block text-[12px] font-medium leading-snug text-[var(--muted)]">
                    {s.label}
                  </dt>
                  <dd className="font-display text-2xl font-extrabold text-[var(--text)]">
                    {s.value}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="t-bg-section border-y t-line" aria-label="Zoho ecosystem">
        <div className="mx-auto max-w-6xl overflow-hidden px-4 py-6 sm:px-6">
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--faint)]">
            Zoho stack I ship in
          </p>
          <div className="marquee-viewport relative mt-4 overflow-hidden" aria-hidden="true">
            <div className="marquee-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex shrink-0 items-center gap-2.5 pr-2.5">
                  {profile.keySkills.map((k: string) => (
                    <span
                      key={`${dup}-${k}`}
                      className="t-chip whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold"
                    >
                      {k}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* KEY SKILLS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-label="Key skills">
        <SectionHeading
          eyebrow="What I do best"
          title="Zoho automation + frontend, together"
          blurb="Techno-functional: I talk to business owners, map the process, then build it in Zoho and the web."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Cloud, t: "CRM Customisation", d: "Modules, fields, Blueprint, assignment rules, views & layouts." },
            { icon: Workflow, t: "Deluge + Flow", d: "Scoring, SLA math, webhooks, cross-app integrations." },
            { icon: Database, t: "Data & Dashboards", d: "Clean models, reports and agent-wise performance views." },
            { icon: Code2, t: "React Frontend", d: "Tracking sites, dashboards and landing pages via REST API." },
          ].map((c, i) => (
            <Reveal key={c.t} delay={i * 0.07}>
              <div className="t-card t-card-hover h-full rounded-2xl p-5">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ background: "var(--chip)", color: "var(--chip-text)" }}
                >
                  <c.icon size={20} />
                </span>
                <h3 className="font-display mt-4 font-bold text-[var(--text)]">{c.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-6">
          <Link
            to="/skills"
            className="inline-flex items-center gap-2 text-sm font-bold hover:underline underline-offset-4"
            style={{ color: "var(--primary)" }}
          >
            Explore all skills <ArrowRight size={16} />
          </Link>
        </Reveal>
      </section>

      {/* FEATURED */}
      <section className="t-bg-section border-y t-line" aria-label="Featured projects">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Proof of work"
              title="3 featured Zoho builds"
              blurb="Client-facing lead automation, Creator ticketing, and non-profit CRM — each with a full case study."
            />
            <Reveal>
              <Link
                to="/projects"
                className="btn-ghost inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold"
              >
                All 9 projects <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {featuredProjects.map((p: any, i: number) => (
              <Reveal key={p.slug} delay={i * 0.08} className="h-full">
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-label="Call to action">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-3xl p-8 sm:p-12 text-center"
            style={{ background: "var(--deep)", color: "#fff" }}
          >
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 20%, rgba(255,255,255,.35), transparent 40%), radial-gradient(circle at 80% 30%, rgba(255,255,255,.2), transparent 40%)",
              }}
              aria-hidden="true"
            />
            <div className="relative">
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] opacity-70">
                Available now
              </p>
              <h2 className="font-display mx-auto mt-2 max-w-xl text-2xl font-extrabold sm:text-3xl">
                Have a messy process? I&apos;ll map it and automate it.
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-[15px] opacity-80">
                Zoho Developer · CRM Consultant · Techno-Functional. Kolkata-based, happy remote.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#023E5C] hover:-translate-y-0.5 transition-transform"
                >
                  Contact Me <ArrowRight size={16} />
                </Link>
                <a
                  href={profile.resumePath}
                  download="Sayan-Thakur-Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-bold text-white hover:bg-white/10"
                >
                  <Download size={16} /> Resume
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
