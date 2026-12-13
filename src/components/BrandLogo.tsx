import { useState } from 'react';
import { BRAND_LOGO_URL } from '../data/astroBinsContent';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
}

export function BrandLogo({ variant = 'header' }: BrandLogoProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <span
        className={`font-[var(--font-display)] font-bold tracking-tight whitespace-nowrap shrink-0 ${
          variant === 'header' ? 'text-xl text-[#0B2545]' : 'text-xl text-white'
        }`}
      >
        Astro Bins
      </span>
    );
  }

  return (
    <img
      src={BRAND_LOGO_URL}
      alt="Astro Bins"
      referrerPolicy="no-referrer"
      onError={() => setImageFailed(true)}
      className={`h-9 w-auto object-contain shrink-0 ${
        variant === 'footer' ? 'rounded-md bg-white/95 px-2 py-1' : ''
      }`}
    />
  );
}
