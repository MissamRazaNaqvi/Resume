import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { portfolioData } from '../data/portfolio';

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      className="border-b border-slate-200/70 bg-[var(--bg-section-alt)] py-16 dark:border-white/[0.07] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Experience"
          title="Work & Client Engagements."
          subtitle="Production experience across frontend architecture, multilingual corporate sites, and Magento 2 / Hyvä e-commerce."
        />

        <div className="relative border-l border-slate-300/80 pl-5 dark:border-white/12 sm:pl-8">
          <div className="space-y-10 sm:space-y-12">
            {experience.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative -ml-1 rounded-2xl p-3 transition-colors hover:bg-white/75 dark:hover:bg-white/[0.03] sm:p-5"
              >
                {/* Minimal Timeline Dot */}
                <span
                  className="absolute -left-[21.5px] top-6 h-2.5 w-2.5 rounded-full border-2 border-blue-600 bg-[var(--bg-section-alt)] dark:border-blue-400 sm:-left-[33.5px] sm:top-7"
                  aria-hidden="true"
                />

                <div className="grid gap-4 lg:grid-cols-12 lg:gap-8">
                  {/* Left Metadata Column */}
                  <div className="min-w-0 lg:col-span-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {item.type}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                      {item.company}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.location}
                      </span>
                      {item.period ? (
                        <span className="inline-flex items-center gap-1 font-mono">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.period}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  {/* Right Role & Responsibilities Column */}
                  <div className="min-w-0 lg:col-span-8">
                    <h4 className="font-display text-base font-bold text-slate-800 dark:text-zinc-100 sm:text-lg">
                      {item.role}
                    </h4>

                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                      {item.responsibilities.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500/70"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {item.technologies?.length ? (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-blue-600/[0.08] px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700 dark:bg-blue-400/10 dark:text-blue-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
