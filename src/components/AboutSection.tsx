import { ArrowUpRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { TARGET_URLS } from '../data/astroBinsContent';

const CUSTOMER_PRIORITIES = [
  'On-time container delivery and scheduled pickup',
  'Clear, upfront quote terms and included weight limits',
  'Responsive local communication from dispatch to haul-away',
  'Driveway-conscious placement and tidy job-site handling',
];

const PITFALLS_TO_AVOID = [
  'Missed pickup windows that delay contractors or driveway access',
  'Hidden surcharges for overweight loads, extensions, or specialty items',
  'Surprise restrictions discovered only after loading debris',
  'Vague service boundaries outside central Houston neighborhoods',
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-sm font-medium text-[#024B6D]">
              About Astro Bins · Independent Directory Model
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight text-balance">
              A Smarter Way to Choose a Local Houston Hauler
            </h2>
            <p className="text-base text-[#325C68] leading-relaxed">
              Finding a dependable roll-off dumpster or debris hauler shouldn&apos;t mean calling a dozen phone numbers
              blindly. Astro Bins organizes local provider profiles, customer review patterns, and practical sizing
              research so you can make an informed decision before you request a quote.
            </p>
            <div className="p-5 rounded-xl bg-[#F5F6F8] border border-[#E2E8F0]">
              <p className="text-sm font-semibold text-[#0B2545]">Directory Role &amp; Independence</p>
              <p className="mt-1.5 text-sm text-[#325C68] leading-relaxed">
                Astro Bins is an informational local directory—not a direct dumpster rental or waste removal operator.
                Container availability, final pricing, weight caps, and service terms are always confirmed directly
                with your chosen company.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
              <a
                href={TARGET_URLS.about}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#024B6D] hover:text-[#0B2545] underline underline-offset-4 decoration-[#F5A623]"
              >
                <span>About Astro Bins</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={TARGET_URLS.methodology}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#024B6D] hover:text-[#0B2545] underline underline-offset-4 decoration-[#F5A623]"
              >
                <span>Ranking Methodology</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={TARGET_URLS.howWeMakeMoney}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#024B6D] hover:text-[#0B2545] underline underline-offset-4 decoration-[#F5A623]"
              >
                <span>How We Make Money</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 sm:p-7 rounded-xl border border-[#E2E8F0] bg-[#F5F6F8]/60">
              <h3 className="text-xl font-bold text-[#0B2545]">What Customers Value Most</h3>
              <p className="mt-2 text-sm text-[#4F6B74]">
                Key reliability signals to look for when comparing local companies:
              </p>
              <ul className="mt-5 space-y-3.5">
                {CUSTOMER_PRIORITIES.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#325C68] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#047655] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-7 rounded-xl border border-[#E2E8F0] bg-white">
              <h3 className="text-xl font-bold text-[#0B2545]">Common Pitfalls to Screen Out</h3>
              <p className="mt-2 text-sm text-[#4F6B74]">
                Frequent rental headaches our comparison guidance helps you avoid:
              </p>
              <ul className="mt-5 space-y-3.5">
                {PITFALLS_TO_AVOID.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#325C68] leading-relaxed">
                    <AlertTriangle className="w-4 h-4 text-[#A74D08] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
