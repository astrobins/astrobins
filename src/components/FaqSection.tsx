import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, TARGET_URLS } from '../data/astroBinsContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="py-16 lg:py-24 bg-[#F5F6F8] border-t border-[#E2E8F0]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-left sm:text-center max-w-2xl sm:mx-auto">
          <p className="text-sm font-medium text-[#024B6D]">Common Questions</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight text-balance">
            Frequently Asked Questions About Houston Dumpster Rentals
          </h2>
          <p className="mt-3 text-base text-[#325C68] leading-relaxed">
            Clear answers on how the Astro Bins directory works, container placement, permits, and rental preparation.
          </p>
        </div>

        <div className="mt-10 divide-y divide-[#E2E8F0] rounded-xl bg-white border border-[#E2E8F0]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full min-h-[56px] px-6 py-4 text-left flex items-center justify-between gap-4 font-[var(--font-sans)] text-base font-semibold text-[#0B2545] hover:bg-[#F5F6F8]/60 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0B2545]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#4F6B74] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0B2545]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div id={panelId} role="region" aria-labelledby={buttonId} className="px-6 pb-5 pt-0.5">
                    <p className="text-sm sm:text-base text-[#325C68] leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-start sm:justify-center">
          <a
            href={TARGET_URLS.faq}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#024B6D] hover:text-[#0B2545] underline underline-offset-4 decoration-[#F5A623]"
          >
            <span>Explore Full FAQ Hub on Astro Bins</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
