import { useState } from 'react';
import { Code2, MapPin, Sparkles } from 'lucide-react';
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
      <div className="group relative mx-auto w-full max-w-[310px] sm:max-w-[350px] lg:max-w-[380px]">
        {/* Subtle offset geometric accent backdrop */}
        <div
          className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full rounded-[2rem] border border-blue-500/20 bg-gradient-to-br from-blue-500/[0.06] to-violet-500/[0.08] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5 dark:border-blue-400/20"
          aria-hidden="true"
        />

          {/* Soft ambient aura */}
          <div
            className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-500/15 via-indigo-500/10 to-violet-500/15 blur-2xl"
            aria-hidden="true"
          />

          {/* Main Portrait Surface */}
          <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[2rem] border border-slate-200/90 bg-gradient-to-br from-slate-50 via-blue-50/70 to-indigo-50/80 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.18)] dark:border-white/12 dark:from-[#181e2d] dark:via-[#1c2336] dark:to-[#151a28] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
            {showImage ? (
              <>
                <img
                  src={portraitSrc}
                  alt={`${personal.name} — ${personal.roleLine}`}
                  loading="eager"
                  decoding="async"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent"
                  aria-hidden="true"
                />
                    <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-white">
                      <div className="min-w-0">
                        <p className="truncate font-display text-base font-bold tracking-tight">
                          {personal.name}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-slate-200">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-300" aria-hidden="true" />
                          <span>{personal.shortLocation}</span>
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-md">
                        {personal.experienceYearsLabel}
                      </span>
                    </div>
                  </>
                  ) : (
                  /* Refined Editorial Studio Crest when portrait image is not yet added */
                  <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-7">
                    {/* Subtle concentric rings */}
                    <div
                      className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-500/10 dark:border-blue-400/10"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-500/[0.07] dark:border-indigo-400/[0.07]"
                      aria-hidden="true"
                    />

                    {/* Top bar */}
                    <div className="relative flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-700 shadow-xs dark:bg-white/[0.08] dark:text-zinc-200 dark:shadow-none">
                        <Code2 className="h-3 w-3 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                        <span>Full-Stack &amp; AI</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-blue-600 dark:text-blue-400">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        {personal.experienceYearsLabel}
                      </span>
                    </div>

                    {/* Center Monogram */}
                    <div className="relative my-auto flex flex-col items-center text-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/25 sm:h-28 sm:w-28">
                        <span className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                          MN<span className="text-blue-200">.</span>
                        </span>
                      </div>
                      <p className="mt-5 font-display text-lg font-bold text-slate-900 dark:text-white">
                        {personal.name}
                      </p>
                        <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400">
                          Software Developer · {personal.shortLocation}
                        </p>
                    </div>

                    {/* Bottom minimal stack line */}
                    <div className="relative flex items-center justify-center gap-2 text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                      <span>React</span>
                      <span aria-hidden="true">·</span>
                      <span>Next.js</span>
                      <span aria-hidden="true">·</span>
                      <span>MERN</span>
                      <span aria-hidden="true">·</span>
                      <span>Gemini AI</span>
                    </div>
                  </div>
        )}
                </div>
              </div>
            );
}
