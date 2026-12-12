import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Database,
  Layout,
  Layers,
  Server,
  Wrench,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { portfolioData } from '../data/portfolio';

  const CATEGORY_META = {
    frontend: {
      icon: Layout,
      shortLabel: 'Frontend',
      dotClass: 'bg-blue-500',
      iconClass: 'text-blue-600 dark:text-blue-400',
    },
    backend: {
      icon: Server,
      shortLabel: 'Backend',
      dotClass: 'bg-indigo-500',
      iconClass: 'text-indigo-600 dark:text-indigo-400',
    },
    database: {
      icon: Database,
      shortLabel: 'Database',
      dotClass: 'bg-emerald-500',
      iconClass: 'text-emerald-600 dark:text-emerald-400',
    },
    ai: {
      icon: BrainCircuit,
      shortLabel: 'AI & ML',
      dotClass: 'bg-violet-500',
      iconClass: 'text-violet-600 dark:text-violet-400',
    },
    tools: {
      icon: Wrench,
      shortLabel: 'Tools',
      dotClass: 'bg-amber-500',
      iconClass: 'text-amber-600 dark:text-amber-400',
    },
    additional: {
      icon: Layers,
      shortLabel: 'E-Commerce',
      dotClass: 'bg-cyan-500',
      iconClass: 'text-cyan-600 dark:text-cyan-400',
    },
  };

  export default function Skills() {
    const { skills } = portfolioData;
const [activeFilter, setActiveFilter] = useState('all');

const visibleCategories =
  activeFilter === 'all'
    ? skills
    : skills.filter((category) => category.id === activeFilter);

return (
  <section
    id="skills"
    className="border-b border-slate-200/70 py-16 dark:border-white/[0.07] sm:py-20 lg:py-24"
  >
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          index="03"
          eyebrow="Technical Skills"
          title="Technologies & Capabilities."
          subtitle="Structured across frontend architecture, backend APIs, databases, AI workflows, and e-commerce platforms."
        />
      </div>

          {/* Clean Filter Tabs */ }
          <div
            className="no-scrollbar -mt-2 mb-10 flex items-center gap-2 overflow-x-auto border-b border-slate-200/80 pb-3 dark:border-white/[0.08]"
            role="tablist"
            aria-label="Filter skills by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${activeFilter === 'all'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100'
                }`}
            >
              All Stack
            </button>

            {skills.map((category) => {
              const meta = CATEGORY_META[category.id] || CATEGORY_META.frontend;
              const isActive = activeFilter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${isActive
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100'
                    }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-blue-400 dark:bg-blue-600' : meta.dotClass
                      }`}
                    aria-hidden="true"
                  />
                  <span>{meta.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Clean Unboxed Editorial Grid */ }
          <div
            className={`grid gap-x-12 gap-y-10 ${visibleCategories.length === 1
                ? 'grid-cols-1'
                : 'grid-cols-1 md:grid-cols-2'
              }`}
          >
            {visibleCategories.map((category, idx) => {
              const meta = CATEGORY_META[category.id] || CATEGORY_META.frontend;
              const Icon = meta.icon;

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className="min-w-0 border-t border-slate-200/80 pt-5 dark:border-white/[0.08]"
                >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <Icon
                            className={`mt-0.5 h-5 w-5 shrink-0 ${meta.iconClass}`}
                            aria-hidden="true"
                          />
                          <div>
                            <h3 className="font-display text-base font-bold text-slate-900 dark:text-zinc-100 sm:text-lg">
                              {category.title}
                            </h3>
                            <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
                              {category.subtitle}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] text-slate-400 dark:text-zinc-500">
                          {category.items.length}
                        </span>
                      </div>

                        <ul className="mt-4 flex flex-wrap gap-2">
                          {category.items.map((skill) => (
                            <li
                              key={skill}
                              className="inline-flex items-center gap-2 rounded-full bg-slate-100/90 px-3.5 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:bg-blue-50 hover:text-blue-700 dark:bg-white/[0.06] dark:text-zinc-200 dark:hover:bg-blue-500/15 dark:hover:text-blue-300"
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`}
                                aria-hidden="true"
                              />
                              <span>{skill}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                      );
          })}
                    </div>
                  </div>
                </section>
              );
            }
