import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { COVERAGE_AREAS, TARGET_URLS } from '../data/astroBinsContent';

const COVERAGE_IMAGE = '/src/assets/images/houston_neighborhood_aerial_1797152316044.jpg';

export function CoverageSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="coverage" className="py-16 lg:py-24 bg-white border-t border-[#E2E8F0]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#024B6D]">Verified Regional Scope</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight text-balance">
                Serving Communities Across Greater Houston, Texas
              </h2>
              <p className="mt-3 text-base text-[#325C68] leading-relaxed">
                Astro Bins connects homeowners and job-site managers with independent waste and dumpster rental
                companies operating across Houston and neighboring communities. Because each listed provider sets its own
                dispatch radius, always verify delivery coverage for your specific street address before booking.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4">
                {COVERAGE_AREAS.map((area) => (
                  <div key={area.name} className="pb-3 border-b border-[#E2E8F0]">
                    <p className="text-sm font-bold text-[#0B2545]">{area.name}</p>
                    <p className="mt-0.5 text-xs text-[#4F6B74]">{area.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <a
                href={TARGET_URLS.home}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#024B6D] hover:text-[#0B2545] underline underline-offset-4 decoration-[#F5A623]"
              >
                <span>Check Provider Availability by City on Astro Bins</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="relative w-full rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F5F6F8] aspect-[4/3] lg:aspect-auto lg:min-h-full">
              {!imgError ? (
                <img
                  src={COVERAGE_IMAGE}
                  alt="Aerial view of tree-lined Greater Houston neighborhoods and skyline at golden hour"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <MapPin className="w-10 h-10 text-[#024B6D] mb-3" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#325C68]">
                    Greater Houston, Pasadena, Pearland, The Woodlands, League City &amp; surrounding Texas towns.
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#061529]/85 via-[#061529]/40 to-transparent"
              />
              <p className="absolute bottom-3.5 left-4 right-4 text-xs sm:text-sm text-white font-medium">
                Coverage spans inner-loop Houston neighborhoods and surrounding suburban corridors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
