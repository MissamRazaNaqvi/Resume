import { motion } from 'framer-motion';
import { ArrowRight, Download, FileText, MapPin } from 'lucide-react';
import ProfilePortraitCard from './ProfilePortraitCard';
import { portfolioData } from '../data/portfolio';

export default function Hero({ onOpenResume }) {
  const { personal } = portfolioData;

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/70 dark:border-white/[0.07]"
    >
      {/* Restrained editorial atmospheric gradient */}
      <div
        className="pointer-events-none absolute -top-36 left-1/4 h-[420px] w-[580px] -translate-x-1/2 rounded-full bg-blue-500/[0.08] blur-[120px] dark:bg-blue-500/[0.11]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-16 h-[320px] w-[380px] rounded-full bg-violet-500/[0.06] blur-[110px] dark:bg-violet-500/[0.08]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Typography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="min-w-0 lg:col-span-7"
          >
                {/* Status & Location Line */}
                <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-600 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-2 font-semibold text-emerald-700 dark:text-emerald-400">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    {personal.heroAvailability}
                  </span>
                  <span className="text-slate-300 dark:text-zinc-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    {personal.shortLocation}
                  </span>
                </div>

                {/* Intro Eyebrow */}
                  <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
                    {personal.heroIntro}
                  </p>

                  {/* Main Heading */}
                    <h1 className="font-display text-[2.1rem] font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.4rem]">
                      {personal.heroHeadingLine1}
                        <span className="mt-1 block bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-sky-300 dark:to-violet-300">
                          {personal.heroHeadingLine2}
                        </span>
                    </h1>

                    {/* Supporting Description */}
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-zinc-300 sm:mt-6 sm:text-lg">
                      {personal.heroDescription}
                    </p>

                    {/* Clean Action Row */}
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                      <a
                        href="#projects"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:from-blue-500 hover:to-indigo-500 sm:w-auto"
                      >
                        <span>Explore My Work</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>

                      <a
                        href="#contact"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-slate-300/90 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-600 dark:border-white/15 dark:text-zinc-100 dark:hover:border-blue-400 dark:hover:text-blue-400 sm:w-auto"
                      >
                        <span>Let&apos;s Connect</span>
                      </a>

                      {personal.resumePdfUrl ? (
                        <a
                          href={personal.resumePdfUrl}
                          download
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 px-2 py-2 text-sm font-medium text-slate-600 underline-offset-4 transition hover:text-blue-600 hover:underline dark:text-zinc-300 dark:hover:text-blue-400 sm:w-auto"
                        >
                          <Download className="h-4 w-4" aria-hidden="true" />
                          <span>Download Resume</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={onOpenResume}
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 px-2 py-2 text-sm font-medium text-slate-600 underline-offset-4 transition hover:text-blue-600 hover:underline dark:text-zinc-300 dark:hover:text-blue-400 sm:w-auto"
                        >
                          <FileText className="h-4 w-4" aria-hidden="true" />
                          <span>Download Resume</span>
                        </button>
                      )}
                    </div>

                    {/* Unboxed Engineering Snapshot Strip */}
                    <dl className="mt-10 grid grid-cols-1 gap-5 border-t border-slate-200/80 pt-6 dark:border-white/[0.08] min-[420px]:grid-cols-3">
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                          Experience
                        </dt>
                        <dd className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-zinc-100">
                          {personal.experienceYearsLabel}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                          Core Stack
                        </dt>
                        <dd className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-zinc-100">
                          React · Next · MERN
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                          Specialties
                        </dt>
                        <dd className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-zinc-100">
                          Gemini AI · Hyvä
                        </dd>
                      </div>
                    </dl>
                  </motion.div>

                  {/* Right Framed Portrait Showcase */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
                    className="min-w-0 lg:col-span-5"
                  >
                    <ProfilePortraitCard />
                  </motion.div>
                </div>
            </div>
          </section>
          );
}
