import { siteConfig } from "@/config/site";
import { waAuditLink } from "@/lib/wa";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { MessageCircle } from "lucide-react";

/**
 * Layout dua kolom asimetris: heading melekat di kiri,
 * daftar keunggulan bernomor di kanan — bukan grid kartu seragam.
 */
export function WhyUs() {
  const { whyUsSection, whyUs } = siteConfig;

  return (
    <section id="keunggulan" aria-labelledby="keunggulan-title" className="relative py-24 sm:py-28">
      {/* Glow sisi kiri */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 -left-48 h-[420px] w-[420px] rounded-full bg-gold-500/6 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Kolom heading melekat */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="keunggulan"
            eyebrow={whyUsSection.eyebrow}
            title={whyUsSection.title}
            description={whyUsSection.description}
            align="left"
          />
          <Reveal delay={200}>
            <a
              href={waAuditLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2.5 rounded-xl border border-wa-500/40 bg-wa-500/10 px-5 py-3 text-sm font-semibold text-wa-400 transition-all hover:bg-wa-500 hover:text-ink-950"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Minta Audit Website Gratis
            </a>
          </Reveal>
        </div>

        {/* Daftar keunggulan bernomor */}
        <ol className="divide-y divide-ink-700/60 border-y border-ink-700/60">
          {whyUs.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 70}>
              <div className="group flex gap-6 py-7 transition-colors duration-300 sm:gap-8">
                <span className="font-display text-2xl font-bold text-ink-600 transition-colors duration-300 group-hover:text-gold-400 sm:text-3xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink-50 sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-300 sm:text-[15px]">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
