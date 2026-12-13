import { useState } from 'react';
import { Hammer } from 'lucide-react';
import { RENTAL_WORKFLOW_STEPS } from '../data/astroBinsContent';

const WORKFLOW_IMAGE = '/src/assets/images/construction_renovation_site_1797152317047.jpg';

export function HowItWorksSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-white border-y border-[#E2E8F0]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-sm font-medium text-[#024B6D]">Step-by-Step Process</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight text-balance">
                How Dumpster Rental Works
              </h2>
              <p className="mt-3 text-base text-[#325C68] leading-relaxed">
                From cleanout planning to final haul-away, understanding the four-stage rental flow helps you coordinate
                smoothly with any local Houston provider.
              </p>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F5F6F8] aspect-[4/3] lg:flex-1 lg:aspect-auto min-h-[260px]">
              {!imgError ? (
                <img
                  src={WORKFLOW_IMAGE}
                  alt="Residential roof replacement and remodeling project using a roll-off dumpster on a Texas driveway"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <Hammer className="w-10 h-10 text-[#024B6D] mb-3" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#325C68]">
                    Coordinated container drop-off, loading, and haul-away for home and job-site projects.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {RENTAL_WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-6 sm:p-7 rounded-xl bg-[#F5F6F8] border border-[#E2E8F0] flex flex-col justify-between"
              >
                <div>
                  <span className="font-[var(--font-mono)] text-2xl font-medium text-[#F5A623] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-[#0B2545]">{item.title}</h3>
                  <p className="mt-2.5 text-sm text-[#325C68] leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
