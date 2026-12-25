import { Star, Quote } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Testimonials() {
  const { testimonialsSection, testimonials } = siteConfig;

  return (
    <section
      id="testimoni"
      aria-labelledby="testimoni-title"
      className="relative border-y border-ink-700/60 bg-ink-900/40 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="testimoni"
          eyebrow={testimonialsSection.eyebrow}
          title={testimonialsSection.title}
          description={testimonialsSection.description}
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name} delay={(i % 4) * 90}>
              <figure className="flex h-full flex-col rounded-2xl border border-ink-700/70 bg-ink-850/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/30">
                <Quote className="size-6 text-gold-500/50" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 text-[13.5px] leading-relaxed text-ink-200">
                  &ldquo;{t.text}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-700/70 pt-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold-500/15 font-display text-xs font-bold text-gold-300">
                    {t.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink-50">{t.name}</p>
                    <p className="truncate text-xs text-ink-400">{t.role}</p>
                  </div>
                </figcaption>
                <p className="mt-3 flex gap-0.5" aria-label={`Rating ${t.rating} dari 5`}>
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="size-3.5 fill-gold-400 text-gold-400" aria-hidden="true" />
                  ))}
                </p>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
