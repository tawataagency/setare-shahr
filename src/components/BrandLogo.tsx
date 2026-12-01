import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl && (
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className={`${
            compact ? 'w-9 h-9' : 'w-11 h-11'
          } rounded-full object-contain shrink-0 shadow-sm`}
          referrerPolicy="no-referrer"
        />
      )}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && BRAND.latinName ? (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.18em] mt-1 ${
              isLightText ? 'text-slate-300' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        ) : (
          !compact && (
            <span
              className={`text-[10px] font-medium mt-1 whitespace-nowrap ${
                isLightText ? 'text-[var(--brand-gold-soft)]' : 'text-[var(--brand-muted)]'
              }`}
            >
              فروشگاه لوازم آرایشی
            </span>
          )
        )}
      </span>
    </span>
  );
}
