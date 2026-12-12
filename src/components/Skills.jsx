import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Database,
  Layout,
  Layers,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import SpotlightSection from './SpotlightSection';
import { portfolioData } from '../data/portfolio';

const CAPABILITY_DETAILS = {
  frontend: {
    icon: Layout,
    tagline: 'UI Architecture & State',
    accentText: 'text-blue-600 dark:text-blue-400',
    accentBg: 'bg-blue-600/10 dark:bg-blue-400/12',
    accentDot: 'bg-blue-600 dark:bg-blue-400',
    capabilities: [
      'Modular, reusable component systems',
      'Multilingual & responsive layouts',
      'Centralized Redux Toolkit state & performance tuning',
    ],
  },
  backend: {
    icon: Server,
    tagline: 'APIs & Authentication',
    accentText: 'text-indigo-600 dark:text-indigo-400',
    accentBg: 'bg-indigo-600/10 dark:bg-indigo-400/12',
    accentDot: 'bg-indigo-600 dark:bg-indigo-400',
    capabilities: [
      'RESTful API architecture with Node.js & Express',
      'Stateless JWT authentication & route protection',
      'Clean client-server integration & error handling',
    ],
  },
  database: {
    icon: Database,
    tagline: 'Relational & Document Data',
    accentText: 'text-emerald-600 dark:text-emerald-400',
    accentBg: 'bg-emerald-600/10 dark:bg-emerald-400/12',
    accentDot: 'bg-emerald-600 dark:bg-emerald-400',
    capabilities: [
      'Document schema design with MongoDB',
      'Structured relational modeling in MySQL',
      'Query optimization for full-stack applications',
    ],
  },
  ai: {
    icon: BrainCircuit,
    tagline: 'LLM & Document Workflows',
    accentText: 'text-violet-600 dark:text-violet-400',
    accentBg: 'bg-violet-600/10 dark:bg-violet-400/12',
    accentDot: 'bg-violet-600 dark:bg-violet-400',
    capabilities: [
      'Gemini API integration & structured prompt design',
      'Automated PDF parsing and ATS match scoring',
      'Actionable skills gap & interview prep insights',
    ],
  },
  tools: {
    icon: Wrench,
    tagline: 'Workflow, QA & Cloud Storage',
    accentText: 'text-amber-600 dark:text-amber-400',
    accentBg: 'bg-amber-600/10 dark:bg-amber-400/12',
    accentDot: 'bg-amber-600 dark:bg-amber-400',
    capabilities: [
      'Git & GitHub branching and collaborative reviews',
      'API verification with Postman & agile delivery via JIRA',
      'Asset storage workflows with AWS S3',
    ],
  },
  additional: {
    icon: Layers,
    tagline: 'Enterprise E-Commerce & PWA',
    accentText: 'text-cyan-600 dark:text-cyan-400',
    accentBg: 'bg-cyan-600/10 dark:bg-cyan-400/12',
    accentDot: 'bg-cyan-600 dark:bg-cyan-400',
    capabilities: [
      'Custom Magento 2 & Hyvä Theme storefronts',
      'Catalogues, PDPs, homepage & industry landing pages',
      'Progressive web app (PWA) & PHP template customization',
    ],
  },
};

export default function Skills() {
  const { skills } = portfolioData;
  const [selectedId, setSelectedId] = useState(skills[0]?.id || 'frontend');
  const [showAllView, setShowAllView] = useState(false);

  const activeCategory =
    skills.find((category) => category.id === selectedId) || skills[0];
  const activeMeta =
    CAPABILITY_DETAILS[activeCategory.id] || CAPABILITY_DETAILS.frontend;
  const ActiveIcon = activeMeta.icon;

  return (
    <SpotlightSection
      id="skills"
      className="border-b border-slate-200/70 py-11 dark:border-white/[0.07] sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            index="03"
            eyebrow="Technical Skills"
            title="Technologies & Capabilities."
          />

          {/* Compact View Mode Toggle */}
          <div className="mb-7 inline-flex self-start rounded-full border border-slate-200/90 bg-slate-100/80 p-0.5 dark:border-white/10 dark:bg-white/[0.04] sm:mb-9">
            <button
              type="button"
              onClick={() => setShowAllView(false)}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                !showAllView
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-white/[0.12] dark:text-white dark:shadow-none'
                  : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              Interactive
            </button>
            <button
              type="button"
              onClick={() => setShowAllView(true)}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                showAllView
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-white/[0.12] dark:text-white dark:shadow-none'
                  : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              Full Stack
            </button>
          </div>
        </div>

        {showAllView ? (
          /* Clean Compact All-Stack Matrix */
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="divide-y divide-slate-200/80 border-t border-slate-200/80 dark:divide-white/[0.08] dark:border-white/[0.08]"
          >
            {skills.map((category) => {
              const meta =
                CAPABILITY_DETAILS[category.id] || CAPABILITY_DETAILS.frontend;
              const Icon = meta.icon;
              return (
                <div
                  key={category.id}
                  className="flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between md:gap-8"
                >
                  <div className="flex items-center gap-3 md:w-64 md:shrink-0">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${meta.accentBg} ${meta.accentText}`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-slate-900 dark:text-zinc-100">
                        {category.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-zinc-400">
                        {meta.tagline}
                      </p>
                    </div>
                  </div>

                  <ul className="flex flex-1 flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <li
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-full bg-slate-100/90 px-3 py-1 text-xs font-medium text-slate-800 dark:bg-white/[0.06] dark:text-zinc-200"
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${meta.accentDot}`}
                          aria-hidden="true"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </motion.div>
        ) : (
          /* Dribbble Dual-Column Interactive Capabilities + Stack Spotlight */
          <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Mobile Horizontal Pill Selector */}
            <div
              className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:hidden"
              role="tablist"
              aria-label="Technology disciplines"
            >
              {skills.map((category) => {
                const meta =
                  CAPABILITY_DETAILS[category.id] || CAPABILITY_DETAILS.frontend;
                const Icon = meta.icon;
                const isSelected = category.id === activeCategory.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(category.id)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                      isSelected
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70 dark:bg-white/[0.06] dark:text-zinc-300'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{category.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Left Capability Selector Rail */}
            <div
              className="hidden divide-y divide-slate-200/70 border-y border-slate-200/70 dark:divide-white/[0.07] dark:border-white/[0.07] lg:col-span-5 lg:block"
              role="tablist"
              aria-label="Technology disciplines"
            >
              {skills.map((category) => {
                const meta =
                  CAPABILITY_DETAILS[category.id] || CAPABILITY_DETAILS.frontend;
                const Icon = meta.icon;
                const isSelected = category.id === activeCategory.id;

                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(category.id)}
                    className={`group flex w-full items-center justify-between gap-3 border-l-2 px-4 py-3.5 text-left transition-all ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/60 dark:border-blue-400 dark:bg-white/[0.04]'
                        : 'border-transparent hover:bg-slate-100/60 dark:hover:bg-white/[0.025]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${
                          isSelected
                            ? `${meta.accentBg} ${meta.accentText}`
                            : 'bg-slate-100 text-slate-500 group-hover:text-slate-800 dark:bg-white/[0.05] dark:text-zinc-400 dark:group-hover:text-zinc-200'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`truncate font-display text-sm font-bold ${
                            isSelected
                              ? 'text-slate-900 dark:text-white'
                              : 'text-slate-700 dark:text-zinc-300'
                          }`}
                        >
                          {category.title}
                        </p>
                        <p className="truncate text-[11px] text-slate-500 dark:text-zinc-400">
                          {meta.tagline}
                        </p>
                      </div>
                    </div>

                    <ArrowRight
                      className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                        isSelected
                          ? 'translate-x-0 text-blue-600 dark:text-blue-400'
                          : '-translate-x-1 text-slate-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Spotlight Showcase Panel */}
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              role="tabpanel"
              aria-label={activeCategory.title}
              className="min-w-0 rounded-2xl border border-slate-200/80 bg-white/85 p-6 shadow-[0_14px_38px_-18px_rgba(15,23,42,0.12)] transition-all duration-300 hover:border-blue-500/35 hover:shadow-[0_18px_44px_-16px_rgba(37,99,235,0.18)] dark:border-white/[0.08] dark:bg-white/[0.025] dark:shadow-none dark:hover:border-blue-400/30 sm:p-7 lg:col-span-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 pb-4 dark:border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${activeMeta.accentBg} ${activeMeta.accentText}`}
                  >
                    <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                      {activeCategory.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">
                      {activeMeta.tagline}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] font-medium text-slate-600 dark:bg-white/[0.06] dark:text-zinc-300">
                  <Sparkles className="h-3 w-3 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span>{activeCategory.items.length} Technologies</span>
                </span>
              </div>

              {/* Tech Stack Badges */}
              <div className="mt-5">
                <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                  Core Stack
                </p>
                <ul className="flex flex-wrap gap-2">
                  {activeCategory.items.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50/90 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-50/80 hover:text-blue-700 hover:shadow-xs dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-100 dark:hover:border-blue-400/50 dark:hover:bg-blue-500/15 dark:hover:text-blue-300"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${activeMeta.accentDot}`}
                        aria-hidden="true"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Practical Capabilities */}
              <div className="mt-6 border-t border-slate-200/70 pt-5 dark:border-white/[0.08]">
                <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                  What I Deliver
                </p>
                <ul className="space-y-2.5">
                  {activeMeta.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-zinc-300"
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${activeMeta.accentText}`}
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </SpotlightSection>
  );
}
