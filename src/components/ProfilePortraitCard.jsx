import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

// Automatically picks up src/assets/profile.{jpg,jpeg,png,webp} when added
const assetPortraits = import.meta.glob(
  '../assets/profile.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

function getResolvedPortraitSrc(configuredSrc) {
  if (typeof configuredSrc === 'string' && configuredSrc.trim().length > 0) {
    return configuredSrc.trim();
  }
  const matchedValues = Object.values(assetPortraits);
  return matchedValues.length > 0 ? matchedValues[0] : null;
}

export default function ProfilePortraitCard() {
  const { personal } = portfolioData;
  const [imageError, setImageError] = useState(false);

  const portraitSrc = getResolvedPortraitSrc(personal.profileImage);
  const showImage = Boolean(portraitSrc) && !imageError;

  return (
    <div className="group relative mx-auto w-full max-w-[270px] sm:max-w-[300px] lg:max-w-[320px]">
      <div
        className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-full w-full rounded-[1.75rem] border border-blue-500/20 bg-gradient-to-br from-blue-500/[0.05] to-violet-500/[0.07] dark:border-blue-400/20"
        aria-hidden="true"
      />

      <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-gradient-to-br from-slate-50 via-blue-50/70 to-indigo-50/80 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.16)] dark:border-white/12 dark:from-[#181e2d] dark:via-[#1c2336] dark:to-[#151a28] dark:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]">
        {showImage ? (
          <>
            <img
              src={portraitSrc}
              alt={`${personal.name} — Software Developer`}
              loading="eager"
              decoding="async"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-white">
              <p className="truncate font-display text-sm font-bold tracking-tight">
                {personal.name}
              </p>
              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-slate-200">
                <MapPin className="h-3 w-3 text-blue-300" aria-hidden="true" />
                {personal.shortLocation}
              </span>
            </div>
          </>
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-500/10 dark:border-blue-400/10"
              aria-hidden="true"
            />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/20 sm:h-24 sm:w-24">
              <span className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                MN<span className="text-blue-200">.</span>
              </span>
            </div>
            <p className="relative mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
              {personal.name}
            </p>
            <p className="relative mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
              Software Developer
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
