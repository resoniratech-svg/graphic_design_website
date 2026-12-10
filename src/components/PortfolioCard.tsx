import React from 'react';
import { Expand } from 'lucide-react';
import type { PortfolioItem } from '../data/portfolio';

interface PortfolioCardProps {
  item: PortfolioItem;
  onSelect: (item: PortfolioItem) => void;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({ item, onSelect }) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`Preview ${item.title} (${item.category})`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl hover:shadow-red-900/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 cursor-pointer"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end justify-between p-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-900 shadow-md">
            <Expand className="h-3.5 w-3.5 text-red-600" />
            Quick Preview
          </span>
        </div>

        <span className="absolute top-3 left-3 rounded-full bg-white/92 backdrop-blur-sm px-3 py-1 text-[11px] font-medium text-red-700 border border-red-100 shadow-2xs">
          {item.category}
        </span>
      </div>

      <div className="p-4 sm:p-5 w-full">
        <h3 className="font-display text-base font-medium text-slate-900 group-hover:text-red-700 transition-colors line-clamp-1">
          {item.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-amber-700">{item.finish}</p>
      </div>
    </button>
  );
};
