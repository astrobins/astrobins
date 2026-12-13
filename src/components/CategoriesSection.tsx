import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES, TARGET_URLS } from '../data/astroBinsContent';

type CategoryFilter = 'all' | 'roll-off' | 'specialty';

export function CategoriesSection() {
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const visibleCategories =
    filter === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((category) => category.group === filter);

  return (
    <section id="categories" className="py-16 lg:py-24 bg-[#F5F6F8]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#024B6D]">Directory Categories</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight text-balance">
              Explore Rental &amp; Waste Service Categories
            </h2>
            <p className="mt-3 text-base text-[#325C68] leading-relaxed">
              Browse the project categories covered across Astro Bins—from residential driveway roll-offs to full-service
              junk removal and recycling specialists.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter directory service categories"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E2E8F0] rounded-lg self-start"
          >
            {[
              { id: 'all', label: 'All Categories' },
              { id: 'roll-off', label: 'Roll-Off Rentals' },
              { id: 'specialty', label: 'Hauling & Recycling' },
            ].map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id as CategoryFilter)}
                  className={`min-h-[40px] px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2545] ${
                    isActive
                      ? 'bg-[#0B2545] text-white'
                      : 'text-[#325C68] hover:text-[#0B2545] hover:bg-[#F5F6F8]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              className="flex flex-col justify-between p-6 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#024B6D]/40 transition-colors"
            >
              <div>
                <p className="text-xs font-medium text-[#4F6B74]">
                  {category.group === 'roll-off' ? 'Roll-Off Container' : 'Specialty Service'}
                </p>
                <h3 className="mt-1.5 text-lg font-bold text-[#0B2545]">{category.title}</h3>
                <p className="mt-2 text-sm text-[#325C68] leading-relaxed">{category.summary}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
                <p className="text-xs text-[#4F6B74] leading-snug">{category.bestFor}</p>
                <a
                  href={category.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Browse ${category.title} providers on Astro Bins`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#024B6D] hover:text-[#0B2545] whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#F5A623]"
                >
                  <span>Explore</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-start">
          <a
            href={TARGET_URLS.services}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#024B6D] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2545]"
          >
            <span>Browse All Services on Astro Bins</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
