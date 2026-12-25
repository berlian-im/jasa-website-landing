import { siteConfig } from "@/config/site";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Process() {
  const { processSection, process } = siteConfig;

  return (
    <section id="proses" aria-labelledby="proses-title" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="proses"
          eyebrow={processSection.eyebrow}
          title={processSection.title}
          description={processSection.description}
        />

        {/* Garis penghubung horizontal di desktop */}
        <div className="relative mt-16">
          <div
            className="absolute top-6 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent lg:block"
            aria-hidden="true"
          />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {process.map((step, i) => (
              <Reveal as="li" key={step.step} delay={i * 110}>
                <div className="relative text-center lg:px-2 lg:text-left">
                  {/* Bulatan nomor di atas garis */}
                  <span className="relative mx-auto grid size-12 place-items-center rounded-full border border-gold-500/50 bg-ink-900 font-display text-sm font-bold text-gold-400 shadow-[0_0_24px_rgba(227,169,59,0.25)] lg:mx-0">
                    {step.step}
                  </span>
                  <p className="mt-5 inline-block rounded-full border border-ink-600 bg-ink-800/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-ink-300">
                    {step.duration}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-bold text-ink-50">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-300">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
