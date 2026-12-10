import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) => {
  const isCentered = align === 'center';

  return (
    <div className={`${isCentered ? 'mx-auto text-center max-w-2xl' : 'text-left max-w-2xl'} mb-10 sm:mb-14`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium tracking-wider uppercase mb-3 ${
            light
              ? 'bg-white/15 text-amber-200 border border-white/20'
              : 'bg-red-50 text-red-700 border border-red-200/80'
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${light ? 'bg-amber-300' : 'bg-red-600'}`} />
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight leading-tight ${
          light ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3.5 text-sm sm:text-base leading-relaxed ${
            light ? 'text-slate-200' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
