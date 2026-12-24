import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

/**
 * Heading section standar: eyebrow kecil bernomor urut + judul display
 * + deskripsi pendukung. Nomor eyebrow dihitung dari urutan tampil.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p
        id={`${id}-label`}
        className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-400"
      >
        <span className="h-px w-8 bg-gold-500/60" aria-hidden="true" />
        {eyebrow}
        {align === "center" && <span className="h-px w-8 bg-gold-500/60" aria-hidden="true" />}
      </p>
      <h2
        aria-labelledby={`${id}-label`}
        className="mt-4 font-display text-3xl font-bold leading-[1.15] tracking-tight text-ink-50 sm:text-4xl lg:text-[2.75rem]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-ink-300 sm:text-lg">{description}</p>
      )}
    </Reveal>
  );
}
