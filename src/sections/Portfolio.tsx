import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { PortfolioCard } from '../components/PortfolioCard';
import { LightboxModal } from '../components/LightboxModal';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/portfolio';

const INITIAL_ALL_COUNT = 9;

export const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [showAllInAll, setShowAllInAll] = useState(false);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All' && !showAllInAll) {
      return filteredItems.slice(0, INITIAL_ALL_COUNT);
    }
    return filteredItems;
  }, [activeCategory, filteredItems, showAllInAll]);

  const selectedIndex = selectedItem
    ? filteredItems.findIndex((item) => item.id === selectedItem.id)
    : -1;

  const handleCategoryChange = (category: PortfolioCategory) => {
    setActiveCategory(category);
    if (category !== 'All') {
      setShowAllInAll(false);
    }
  };

  const handlePrev = () => {
    if (filteredItems.length <= 1 || selectedIndex === -1) return;
    const prevIdx = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[prevIdx]);
  };

  const handleNext = () => {
    if (filteredItems.length <= 1 || selectedIndex === -1) return;
    const nextIdx = (selectedIndex + 1) % filteredItems.length;
    setSelectedItem(filteredItems[nextIdx]);
  };

  return (
    <section
      id="portfolio"
      className="py-16 sm:py-22 bg-gradient-to-br from-sky-100/75 via-indigo-100/55 to-rose-100/70 bg-animated-pastel border-t border-sky-200/60"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Work"
          title="Selected Print & Design Portfolio"
          subtitle="Inspect recent commercial printing runs, tactile paper finishes, and custom branding collateral. Click any sample for a full preview."
        />

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter portfolio by category"
          className="mb-9 flex flex-wrap items-center justify-center gap-2"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                  isActive
                    ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white shadow-md shadow-red-600/20'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-red-300 hover:text-red-700'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <PortfolioCard
              key={item.id}
              item={item}
              onSelect={(chosen) => setSelectedItem(chosen)}
            />
          ))}
        </div>

        {/* Expand / Collapse button when viewing "All" */}
        {activeCategory === 'All' && filteredItems.length > INITIAL_ALL_COUNT && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAllInAll((prev) => !prev)}
              className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-6 py-3 text-sm font-semibold text-red-700 shadow-xs transition-all hover:bg-red-50 hover:border-red-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            >
              {showAllInAll ? (
                <>
                  <span>Show Featured Samples</span>
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  <span>View All {filteredItems.length} Print &amp; Design Samples</span>
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}

        <LightboxModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onPrev={handlePrev}
          onNext={handleNext}
          hasMultiple={filteredItems.length > 1}
        />
      </div>
    </section>
  );
};
