import {
  Building2,
  ShoppingBag,
  Rocket,
  Code2,
  Search,
  Wrench,
  Check,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const iconMap: Record<string, LucideIcon> = {
  building: Building2,
  cart: ShoppingBag,
  rocket: Rocket,
  code: Code2,
  search: Search,
  wrench: Wrench,
};

export function Services() {
  const { servicesSection, services } = siteConfig;

  return (
    <section id="layanan" aria-labelledby="layanan-title" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="layanan"
          eyebrow={servicesSection.eyebrow}
          title={servicesSection.title}
          description={servicesSection.description}
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Building2;
            return (
              <Reveal as="li" key={service.title} delay={(i % 3) * 90}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-ink-700/70 bg-ink-850/70 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/40 hover:bg-ink-800 hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)]">
                  <span className="pointer-events-none absolute top-0 right-0 h-20 w-20 rounded-bl-[3rem] bg-gold-500/6 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="grid size-12 place-items-center rounded-xl border border-gold-500/25 bg-gold-500/10 text-gold-400 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-ink-950">
                    <Icon className="size-5.5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink-50">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-300">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-ink-700/70 pt-4">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-[13px] text-ink-200">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-wa-500" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#paket"
                    className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[13px] font-semibold text-gold-400 transition-colors hover:text-gold-300"
                  >
                    Lihat paket relevan
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
