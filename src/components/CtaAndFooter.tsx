import { ArrowUpRight } from 'lucide-react';
import { INTERNAL_NAV_LINKS, TARGET_URLS } from '../data/astroBinsContent';
import { BrandLogo } from './BrandLogo';

export function CtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="py-16 lg:py-20 text-white"
      style={{ background: 'linear-gradient(135deg, #0B2545 0%, #024B6D 100%)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8">
            <h2
              id="cta-heading"
              className="text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance"
            >
              Ready to Compare Local Dumpster Rental Companies in Houston?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-[65ch]">
              Visit the official Astro Bins directory to review active Greater Houston providers, examine customer
              review insights, and reach out directly to companies that match your container size and timeline.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-200">
              <a
                href={TARGET_URLS.contact}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#F5A623] underline underline-offset-4 decoration-white/30"
              >
                <span>Contact Astro Bins</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={TARGET_URLS.reportIssue}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#F5A623] underline underline-offset-4 decoration-white/30"
              >
                <span>Report a Listing Issue</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <a
              href={TARGET_URLS.home}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 text-base font-semibold text-[#0B2545] bg-[#F5A623] hover:bg-[#E09212] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Visit Official Directory</span>
              <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const footerAnchors = [
    ...INTERNAL_NAV_LINKS,
    { label: 'Coverage', href: '#coverage' },
  ];

  return (
    <footer className="bg-[#081A33] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="max-w-md space-y-3">
            <a href="#top" className="inline-flex items-center" aria-label="Back to top of Astro Bins">
              <BrandLogo variant="footer" />
            </a>
            <p className="text-sm text-slate-300 leading-relaxed">
              Astro Bins is an independent local directory for Greater Houston, Texas. We do not rent dumpsters or haul
              waste directly; all quotes, terms, and availability are confirmed with independent providers.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-200">
            {footerAnchors.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 py-1 hover:text-[#F5A623] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} Astro Bins. Informational directory guide for Greater Houston, TX.</p>
          <p>Verify provider credentials, pricing, and scheduling directly before booking.</p>
        </div>
      </div>
    </footer>
  );
}
