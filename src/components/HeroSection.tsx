import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Truck } from 'lucide-react';
import { DIRECTORY_PILLARS, TARGET_URLS } from '../data/astroBinsContent';

const HERO_IMAGE = '/src/assets/images/hero_houston_dumpster_1797152317487.jpg';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden text-white"
      style={{ background: 'linear-gradient(135deg, #0B2545 0%, #024B6D 100%)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#F5A623] tracking-wide">
              Greater Houston, Texas · Independent Local Directory
            </p>

            <h1
              className="mt-4 font-bold tracking-tight text-white text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.12 }}
            >
              Compare Local Dumpster Rental Companies in Houston
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-[65ch]">
              Astro Bins helps homeowners, contractors, and property managers evaluate local dumpster rental and waste
              hauling companies across Greater Houston. Review service categories, understand container sizing, and
              contact independent providers directly for quotes and delivery availability.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={TARGET_URLS.home}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-base font-semibold text-[#0B2545] bg-[#F5A623] hover:bg-[#E09212] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore Official Directory</span>
                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
              </a>

              <a
                href="#guides"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-2 py-2 text-sm sm:text-base font-medium text-white/90 hover:text-[#F5A623] underline underline-offset-4 decoration-white/30 hover:decoration-[#F5A623] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Size &amp; Material Guide</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="relative w-full rounded-xl overflow-hidden border border-white/15 bg-[#081C35] min-h-[260px] lg:min-h-full aspect-video lg:aspect-auto">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Black roll-off dumpster resting on protective wooden boards in a Houston brick home driveway"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0B2545] to-[#024B6D]">
                  <Truck className="w-12 h-12 text-[#F5A623] mb-3" aria-hidden="true" />
                  <p className="text-sm font-medium text-slate-200">
                    Driveway-friendly roll-off containers for residential &amp; construction projects
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#061529]/90 via-[#061529]/45 to-transparent"
              />
              <p className="absolute bottom-3.5 left-4 right-4 text-xs sm:text-sm text-slate-100 font-medium">
                Protective driveway boards and roll-off placement suited for Houston residential projects.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {DIRECTORY_PILLARS.map((pillar) => (
            <div key={pillar.index} className="space-y-1.5">
              <div className="flex items-baseline gap-2.5">
                <span className="font-[var(--font-mono)] text-xs text-[#F5A623] tabular-nums">{pillar.index}.</span>
                <h2 className="text-base font-semibold text-white font-[var(--font-sans)]">{pillar.title}</h2>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
