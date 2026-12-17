import { useState, type FormEvent } from "react";
import { CheckCircle2, Copy, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { profile } from "../data/profile";
import { usePageMeta } from "../hooks/usePageMeta";
import Reveal from "../components/Reveal";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";

export default function Contact() {
  usePageMeta(
    "Contact",
    "Contact Sayan Thakur — WhatsApp, email, phone, GitHub, LinkedIn. Open to Kolkata-based and remote Zoho Developer roles."
  );
  const [copied, setCopied] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(null), 1800);
    } catch {}
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const enquiryType = String(data.get("enquiry-type") || "").trim();
    const message = String(data.get("message") || "").trim();

    const lines = [
      "Hello Sayan,",
      "",
      `*Name:* ${name}`,
      `*Email:* ${email}`,
      enquiryType ? `*Enquiry:* ${enquiryType}` : "",
      subject ? `*Subject:* ${subject}` : "",
      `*Message:* ${message}`,
    ].filter(Boolean);

    const whatsappNumber = profile.whatsapp || "918420477615";
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const cards = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: profile.phoneDisplay,
      href: `https://wa.me/${profile.whatsapp || "918420477615"}`,
      external: true,
    },
    {
      icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      external: false,
    },
    {
      icon: Phone,
      label: "Phone",
      value: profile.phoneDisplay,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
      external: false,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6">
      <Reveal>
        <p className="text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--primary)" }}>
          Contact
        </p>
        <h1 className="font-display mt-2 max-w-2xl text-3xl font-extrabold text-[var(--text)] sm:text-4xl">
          Let&apos;s automate something together.
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--muted)]">
          Fastest reply: WhatsApp or email. I&apos;m {profile.availability.toLowerCase()} — send your role,
          process pain-point, or Zoho brief and I&apos;ll reply with how I&apos;d approach it.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left: direct channels */}
        <div className="space-y-4">
          {cards.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.06}>
              <div className="t-card rounded-2xl p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
                    <c.icon size={15} /> {c.label}
                  </p>
                  <button
                    type="button"
                    onClick={() => copy(c.value, c.label)}
                    className="inline-flex items-center gap-1.5 text-[12px] font-bold hover:underline underline-offset-4"
                    style={{ color: "var(--primary)" }}
                    aria-label={`Copy ${c.label}`}
                  >
                    {copied === c.label ? (
                      <><CheckCircle2 size={14} /> Copied</>
                    ) : (
                      <><Copy size={14} /> Copy</>
                    )}
                  </button>
                </div>
                <a
                  href={c.href}
                  target={c.external ? "_blank" : undefined}
                  rel={c.external ? "noreferrer" : undefined}
                  className="font-display mt-2 block break-all text-lg font-bold text-[var(--text)] hover:underline underline-offset-4"
                >
                  {c.value}
                </a>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.18}>
            <div className="t-card rounded-2xl p-5">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
                Elsewhere
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold"
                >
                  <GithubIcon size={16} /> GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold"
                >
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
              </div>
              <p className="mt-4 flex items-center gap-2 text-sm text-[var(--muted)]">
                <MapPin size={15} /> {profile.location}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Right: WhatsApp form */}
        <Reveal delay={0.08}>
          <form
            onSubmit={handleSubmit}
            className="t-card rounded-2xl p-6 sm:p-7"
            aria-label="Contact form"
          >
            <h2 className="font-display text-xl font-bold text-[var(--text)]">Send a message</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Fill out the form below to send your enquiry straight to my WhatsApp ({profile.phoneDisplay}).
            </p>
            {whatsappUrl && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2 rounded-xl border border-green-500/40 bg-green-500/10 p-4 text-sm font-medium text-[var(--text)]"
              >
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-green-600" />
                <div>
                  <p>Your message is ready in WhatsApp. Send it directly in the opened chat.</p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block font-bold underline underline-offset-4"
                    style={{ color: "var(--primary)" }}
                  >
                    Open WhatsApp chat again →
                  </a>
                </div>
              </div>
            )}

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cf-name" className="mb-1.5 block text-[13px] font-bold text-[var(--text)]">
                  Name *
                </label>
                <input
                  id="cf-name"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  className="t-input w-full rounded-xl px-4 py-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="cf-email" className="mb-1.5 block text-[13px] font-bold text-[var(--text)]">
                  Email *
                </label>
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="t-input w-full rounded-xl px-4 py-3 text-sm"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="cf-subject" className="mb-1.5 block text-[13px] font-bold text-[var(--text)]">
                Subject
              </label>
              <input
                id="cf-subject"
                name="subject"
                placeholder="e.g. Zoho CRM build for our admissions team"
                className="t-input w-full rounded-xl px-4 py-3 text-sm"
              />
            </div>

            <div className="mt-4">
              <label htmlFor="cf-type" className="mb-1.5 block text-[13px] font-bold text-[var(--text)]">
                I&apos;m reaching out about
              </label>
              <select
                id="cf-type"
                name="enquiry-type"
                className="t-input w-full rounded-xl px-4 py-3 text-sm"
                defaultValue="Hiring — Zoho Developer role"
              >
                <option>Hiring — Zoho Developer role</option>
                <option>Hiring — CRM Consultant role</option>
                <option>Freelance / contract Zoho build</option>
                <option>Frontend / React work</option>
                <option>Something else</option>
              </select>
            </div>

            <div className="mt-4">
              <label htmlFor="cf-msg" className="mb-1.5 block text-[13px] font-bold text-[var(--text)]">
                Message *
              </label>
              <textarea
                id="cf-msg"
                name="message"
                required
                rows={5}
                placeholder="Tell me about the role or process you want automated…"
                className="t-input w-full resize-y rounded-xl px-4 py-3 text-sm"
              />
            </div>

            <button
              type="submit"
              className="btn-primary mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold sm:w-auto"
            >
              <Send size={16} /> Send via WhatsApp
            </button>
            <p className="mt-3 text-[12px] text-[var(--faint)]">
              Prefer email?{" "}
              <a className="font-bold hover:underline" style={{ color: "var(--primary)" }} href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </p>
          </form>
        </Reveal>
      </div>
    </div>
  );
}
