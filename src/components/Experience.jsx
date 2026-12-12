import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import SectionHeader from './SectionHeader';
import SpotlightSection from './SpotlightSection';
import { portfolioData } from '../data/portfolio';

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <SpotlightSection
      id="experience"
      className="border-b border-slate-200/70 bg-[var(--bg-section-alt)] py-11 dark:border-white/[0.07] sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Experience"
          title="Work & Client Engagements."
        />

        <div className="relative border-l border-slate-300/80 pl-5 dark:border-white/12 sm:pl-7">
          <div className="space-y-6 sm:space-y-7">
            {experience.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group/exp relative -ml-1 rounded-xl border border-transparent px-2.5 py-2 transition-all duration-200 hover:border-blue-500/20 hover:bg-white/80 hover:shadow-xs dark:hover:border-blue-400/20 dark:hover:bg-white/[0.04] dark:hover:shadow-none sm:px-4 sm:py-3"
              >
                <span
                  className="absolute -left-[21.5px] top-4 h-2.5 w-2.5 rounded-full border-2 border-blue-600 bg-[var(--bg-section-alt)] transition-transform duration-200 group-hover/exp:scale-125 group-hover/exp:bg-blue-600 dark:border-blue-400 dark:group-hover/exp:bg-blue-400 sm:-left-[29.5px] sm:top-5"
                  aria-hidden="true"
                />

                <div className="grid gap-3 lg:grid-cols-12 lg:gap-8">
                  <div className="min-w-0 lg:col-span-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                        {item.type}
                      </span>
                      {item.period ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          {item.period}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-1 font-display text-base font-bold text-slate-900 transition-colors group-hover/exp:text-blue-700 dark:text-white dark:group-hover/exp:text-blue-300 sm:text-lg">
                      {item.company}
                    </h3>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-500 dark:text-zinc-400">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {item.location}
                    </p>
                  </div>

                  <div className="min-w-0 lg:col-span-8">
                    <h4 className="font-display text-sm font-bold text-slate-800 dark:text-zinc-100 sm:text-base">
                      {item.role}
                    </h4>

                    <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                      {item.responsibilities.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500/70"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </SpotlightSection>
  );
}
