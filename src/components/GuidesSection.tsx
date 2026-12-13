import { useState } from 'react';
import { ArrowUpRight, Check, Info, ShieldAlert } from 'lucide-react';
import {
  CONTAINER_SIZES,
  MATERIAL_GROUPS,
  PROJECT_QUICK_REFERENCE,
  QUOTE_FACTORS,
  TARGET_URLS,
} from '../data/astroBinsContent';

export function GuidesSection() {
  const [selectedSizeId, setSelectedSizeId] = useState(CONTAINER_SIZES[1].id);
  const [selectedMaterialId, setSelectedMaterialId] = useState(MATERIAL_GROUPS[0].id);

  const activeSize = CONTAINER_SIZES.find((size) => size.id === selectedSizeId) ?? CONTAINER_SIZES[1];
  const activeMaterial = MATERIAL_GROUPS.find((group) => group.id === selectedMaterialId) ?? MATERIAL_GROUPS[0];

  return (
    <section id="guides" className="py-16 lg:py-24 bg-[#F5F6F8]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Part 1: Dumpster Sizes & Project Matching */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#024B6D]">Sizing &amp; Planning Resources</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight text-balance">
                Dumpster Sizes &amp; Project Matching Guide
              </h2>
              <p className="mt-3 text-base text-[#325C68] leading-relaxed">
                Selecting the right cubic-yard container avoids driveway crowding and costly second-haul fees. Compare
                typical roll-off dimensions before contacting a local hauler.
              </p>
            </div>
            <a
              href={TARGET_URLS.guides}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#024B6D] hover:text-[#0B2545] underline underline-offset-4 decoration-[#F5A623] whitespace-nowrap shrink-0 self-start lg:self-end"
            >
              <span>Read Full Planning Guides</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Size Selector */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-white border border-[#E2E8F0]">
              <div
                role="tablist"
                aria-label="Select dumpster container size"
                className="grid grid-cols-2 sm:grid-cols-4 gap-2"
              >
                {CONTAINER_SIZES.map((size) => {
                  const isActive = size.id === activeSize.id;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedSizeId(size.id)}
                      className={`min-h-[44px] px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2545] ${
                        isActive
                          ? 'bg-[#0B2545] text-white'
                          : 'bg-[#F5F6F8] text-[#325C68] hover:text-[#0B2545] hover:bg-[#E2E8F0]/60'
                      }`}
                    >
                      <span className="font-[var(--font-mono)] tabular-nums">{size.yards} yd</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-6 border-t border-[#E2E8F0]">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="text-2xl font-bold text-[#0B2545]">{activeSize.label} Roll-Off Container</h3>
                  <span className="font-[var(--font-mono)] text-sm font-medium text-[#024B6D] tabular-nums">
                    {activeSize.dimensions} · {activeSize.truckLoads}
                  </span>
                </div>

                {/* Proportional Cubic Yard Capacity Bar */}
                <div className="mt-5" aria-hidden="true">
                  <div className="flex items-center justify-between text-xs text-[#4F6B74] mb-1.5">
                    <span>Relative container volume</span>
                    <span className="font-[var(--font-mono)] tabular-nums">{activeSize.yards} / 40 cubic yards</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#F5F6F8] overflow-hidden border border-[#E2E8F0]">
                    <div
                      className="h-full bg-[#F5A623] transition-transform duration-200 origin-left"
                      style={{ transform: `scaleX(${activeSize.yards / 40})` }}
                    />
                  </div>
                </div>

                <p className="mt-5 text-sm sm:text-base text-[#325C68] leading-relaxed">{activeSize.guidance}</p>

                <div className="mt-5 pt-5 border-t border-[#E2E8F0]">
                  <p className="text-xs font-semibold text-[#0B2545]">Typical matching jobs</p>
                  <ul className="mt-2.5 space-y-2">
                    {activeSize.idealProjects.map((project) => (
                      <li key={project} className="flex items-center gap-2.5 text-sm text-[#325C68]">
                        <Check className="w-4 h-4 text-[#047655] shrink-0" aria-hidden="true" />
                        <span>{project}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Project-to-Size Quick Reference Table */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-xl bg-white border border-[#E2E8F0]">
              <h3 className="text-xl font-bold text-[#0B2545]">Common Projects &amp; Typical Sizes</h3>
              <p className="mt-1.5 text-sm text-[#4F6B74]">
                Quick reference ranges—confirm exact dimensions with your provider.
              </p>

              <div className="mt-5 divide-y divide-[#E2E8F0]">
                {PROJECT_QUICK_REFERENCE.map((row) => (
                  <div key={row.project} className="py-3.5 flex items-center justify-between gap-4">
                    <span className="text-sm font-medium text-[#0B2545]">{row.project}</span>
                    <span className="font-[var(--font-mono)] text-sm font-medium text-[#024B6D] tabular-nums whitespace-nowrap shrink-0">
                      {row.recommendedSize}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Accepted vs Restricted Materials */}
        <div className="p-6 sm:p-8 lg:p-10 rounded-xl bg-white border border-[#E2E8F0]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#024B6D]">Load Preparation</p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight text-balance">
                What Can You Throw Away?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#325C68] leading-relaxed">
                Understanding standard debris rules versus specialty and hazardous items prevents rejected pickups and
                surprise disposal fees.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Material acceptance categories"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F5F6F8] border border-[#E2E8F0] rounded-lg self-start"
            >
              {MATERIAL_GROUPS.map((group) => {
                const isActive = group.id === activeMaterial.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedMaterialId(group.id)}
                    className={`min-h-[40px] px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2545] ${
                      isActive
                        ? 'bg-[#0B2545] text-white'
                        : 'text-[#325C68] hover:text-[#0B2545] hover:bg-white'
                    }`}
                  >
                    {group.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E2E8F0] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <h3 className="text-xl font-bold text-[#0B2545]">{activeMaterial.headline}</h3>
              <p className="text-sm text-[#325C68] leading-relaxed">{activeMaterial.description}</p>
              <div className="p-4 rounded-lg bg-[#F5F6F8] border border-[#E2E8F0] flex items-start gap-3">
                {activeMaterial.id === 'restricted' ? (
                  <ShieldAlert className="w-5 h-5 text-[#BE123C] shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <Info className="w-5 h-5 text-[#024B6D] shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <p className="text-xs sm:text-sm text-[#325C68] leading-relaxed">{activeMaterial.guidanceNote}</p>
              </div>
            </div>

            <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {activeMaterial.items.map((item) => (
                <li
                  key={item}
                  className="p-3.5 rounded-lg bg-[#F5F6F8]/70 border border-[#E2E8F0] flex items-start gap-2.5 text-sm text-[#0B2545]"
                >
                  {activeMaterial.id === 'everyday' && (
                    <Check className="w-4 h-4 text-[#047655] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  {activeMaterial.id === 'provider-matched' && (
                    <Info className="w-4 h-4 text-[#A74D08] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  {activeMaterial.id === 'restricted' && (
                    <ShieldAlert className="w-4 h-4 text-[#BE123C] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Part 3: Evergreen Quote Factors */}
        <div>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#024B6D]">Transparent Estimating</p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight text-balance">
              What Affects a Dumpster Rental Quote
            </h2>
            <p className="mt-2 text-base text-[#325C68] leading-relaxed">
              Independent haulers calculate quotes around five core project variables. Confirming each detail upfront
              helps you compare local offers apples-to-apples.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {QUOTE_FACTORS.map((factor) => (
              <div key={factor.number} className="p-5 rounded-xl bg-white border border-[#E2E8F0]">
                <span className="font-[var(--font-mono)] text-xs font-medium text-[#024B6D] tabular-nums">
                  {factor.number}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#0B2545]">{factor.title}</h3>
                <p className="mt-2 text-sm text-[#325C68] leading-relaxed">{factor.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
