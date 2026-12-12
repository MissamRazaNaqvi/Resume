import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  FileText,
  Github,
  Linkedin,
  MapPin,
} from 'lucide-react';
import SpotlightSection from './SpotlightSection';
import { portfolioData } from '../data/portfolio';

const ORBIT_NODES = [
  {
    id: 'react',
    label: 'React.js',
    detail: 'Modular UI systems & interactive frontends',
    positionClass: 'left-1/2 -top-4 -translate-x-1/2',
    dotClass: 'bg-sky-500',
  },
  {
    id: 'nextjs',
    label: 'Next.js',
    detail: 'Multilingual SSR apps & performance tuning',
    positionClass: 'right-1 top-[26%] sm:right-2',
    dotClass: 'bg-blue-600 dark:bg-blue-400',
  },
  {
    id: 'ai',
    label: 'Gemini AI',
    detail: 'PDF parsing, ATS scoring & smart workflows',
    positionClass: 'right-4 bottom-[14%] sm:right-6',
    dotClass: 'bg-violet-500',
  },
  {
    id: 'mern',
    label: 'MERN Stack',
    detail: 'Node.js, Express, MongoDB & JWT APIs',
    positionClass: 'left-4 bottom-[14%] sm:left-6',
    dotClass: 'bg-emerald-500',
  },
  {
    id: 'hyva',
    label: 'Magento · Hyvä',
    detail: 'High-speed e-commerce storefronts & PDPs',
    positionClass: 'left-0 top-[26%] sm:left-1',
    dotClass: 'bg-indigo-500',
  },
];

function isSafeHttpUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url);
}

export default function Hero({ onOpenResume }) {
  const { personal } = portfolioData;
  const [activeNodeId, setActiveNodeId] = useState('react');

  const hasGitHub = isSafeHttpUrl(personal.social.github);
  const hasLinkedIn = isSafeHttpUrl(personal.social.linkedin);
  const activeNode =
    ORBIT_NODES.find((node) => node.id === activeNodeId) || ORBIT_NODES[0];

  return (
    <SpotlightSection
      id="home"
      alwaysVisible
      className="border-b border-slate-200/70 dark:border-white/[0.07]"
    >
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Minimal Punchy Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="min-w-0 text-center lg:col-span-6 lg:text-left"
          >
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-slate-200/90 bg-white/80 px-3.5 py-1 text-xs font-medium text-slate-600 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {personal.heroAvailability}
              </span>
              <span className="text-slate-300 dark:text-zinc-600" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                {personal.shortLocation}
              </span>
            </div>

            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
              {personal.name}
            </p>

            <h1 className="font-display text-[2.25rem] font-extrabold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.5rem]">
              Crafting Modern
              <span className="mt-0.5 block bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-sky-300 dark:to-violet-300">
                Web &amp; AI Products.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-zinc-300 sm:text-base lg:mx-0">
              Software Developer with 3 years building fast, scalable React,
              Next.js, MERN, and AI-powered experiences.
            </p>

            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:-translate-y-0.5 hover:from-blue-500 hover:to-indigo-500 hover:shadow-lg hover:shadow-blue-600/25 sm:w-auto"
              >
                <span>Explore Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-slate-300/90 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-800 backdrop-blur-xs transition hover:-translate-y-0.5 hover:border-blue-600 hover:text-blue-600 dark:border-white/15 dark:bg-white/[0.04] dark:text-zinc-100 dark:hover:border-blue-400 dark:hover:text-blue-400 sm:w-auto"
              >
                <span>Connect</span>
              </a>

              <div className="flex items-center gap-2">
                {personal.resumePdfUrl ? (
                  <a
                    href={personal.resumePdfUrl}
                    download
                    aria-label="Download Resume"
                    title="Download Resume"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200/60 hover:text-blue-600 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-blue-400"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Resume</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200/60 hover:text-blue-600 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-blue-400"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Resume</span>
                  </button>
                )}

                {hasGitHub ? (
                  <a
                    href={personal.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    title="GitHub"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-white/80 text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-500 hover:text-blue-600 dark:border-white/12 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}

                {hasLinkedIn ? (
                  <a
                    href={personal.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-white/80 text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-500 hover:text-blue-600 dark:border-white/12 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>

          {/* Right Creative Interactive Orbital Constellation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="flex flex-col items-center lg:col-span-6"
          >
            <div className="relative flex h-[280px] w-[280px] items-center justify-center sm:h-[330px] sm:w-[330px]">
              <div
                className="pointer-events-none absolute h-44 w-44 rounded-full bg-gradient-to-tr from-blue-500/20 via-indigo-500/15 to-violet-500/20 blur-2xl dark:from-blue-500/25 dark:to-violet-500/25"
                aria-hidden="true"
              />

              <div
                className="animate-orbit-slow pointer-events-none absolute inset-2 rounded-full border border-dashed border-slate-300/80 dark:border-white/15"
                aria-hidden="true"
              />

              <div
                className="animate-orbit-reverse pointer-events-none absolute inset-10 rounded-full border border-blue-500/25 dark:border-blue-400/25"
                aria-hidden="true"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-violet-500" />
              </div>

              <div
                className="pointer-events-none absolute inset-20 rounded-full border border-slate-200/80 dark:border-white/10"
                aria-hidden="true"
              />

              <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-slate-200/90 bg-white/95 shadow-[0_14px_35px_-10px_rgba(37,99,235,0.28)] backdrop-blur-md dark:border-white/15 dark:bg-[#192033]/95 dark:shadow-[0_14px_35px_-10px_rgba(0,0,0,0.6)] sm:h-28 sm:w-28">
                <span className="font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  MN<span className="text-blue-600 dark:text-blue-400">.</span>
                </span>
                <span className="mt-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                  3 Yrs
                </span>
              </div>

              {ORBIT_NODES.map((node) => {
                const isActive = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => setActiveNodeId(node.id)}
                    onFocus={() => setActiveNodeId(node.id)}
                    onClick={() => setActiveNodeId(node.id)}
                    aria-pressed={isActive}
                    className={`absolute z-20 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold backdrop-blur-md transition-all duration-200 sm:text-xs ${
                      node.positionClass
                    } ${
                      isActive
                        ? 'scale-105 border-blue-500/60 bg-slate-900 text-white shadow-md shadow-blue-600/20 dark:border-blue-400/60 dark:bg-white dark:text-slate-950'
                        : 'border-slate-200/90 bg-white/90 text-slate-700 shadow-xs hover:border-blue-400 hover:text-blue-700 dark:border-white/12 dark:bg-[#1b2235]/90 dark:text-zinc-200 dark:hover:border-blue-400/50 dark:hover:text-white'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? 'bg-blue-400 dark:bg-blue-600' : node.dotClass
                      }`}
                      aria-hidden="true"
                    />
                    <span className="whitespace-nowrap">{node.label}</span>
                  </button>
                );
              })}
            </div>

            <p
              aria-live="polite"
              className="mt-5 min-h-[1.5rem] max-w-xs text-center font-mono text-xs text-slate-500 dark:text-zinc-400 sm:max-w-sm"
            >
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                {activeNode.label}:
              </span>{' '}
              {activeNode.detail}
            </p>
          </motion.div>
        </div>
      </div>
    </SpotlightSection>
  );
}
