import { siteConfig } from "@/config/site";

/** Strip marquee teknologi — dua salinan untuk loop mulus */
export function TechMarquee() {
  const items = [...siteConfig.marquee, ...siteConfig.marquee];

  return (
    <div
      aria-label="Teknologi yang kami gunakan"
      className="relative border-y border-ink-700/60 bg-ink-900/50 py-5"
    >
      <div className="mask-fade-x overflow-hidden">
        <ul className="animate-marquee flex w-max items-center gap-10">
          {items.map((tech, i) => (
            <li
              key={`${tech}-${i}`}
              aria-hidden={i >= siteConfig.marquee.length}
              className="flex items-center gap-10 text-sm font-medium tracking-wide whitespace-nowrap text-ink-400"
            >
              {tech}
              <span className="size-1 rounded-full bg-gold-500/50" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
