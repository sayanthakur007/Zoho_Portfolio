import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  blurb,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  blurb?: string;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <Reveal className={centered ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}>
      <p
        className="text-[12px] font-bold uppercase tracking-[0.18em]"
        style={{ color: "var(--primary)" }}
      >
        {eyebrow}
      </p>
      <h2 className="font-display mt-2 text-2xl sm:text-3xl font-bold text-[var(--text)]">
        {title}
      </h2>
      {blurb && <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">{blurb}</p>}
    </Reveal>
  );
}
