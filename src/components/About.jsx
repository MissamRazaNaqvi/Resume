import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import SpotlightSection from './SpotlightSection';
import { portfolioData } from '../data/portfolio';

export default function About() {
  const { about } = portfolioData;

  return (
    <SpotlightSection
      id="about"
      className="border-b border-slate-200/70 py-11 dark:border-white/[0.07] sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader index="01" eyebrow="About" title={about.heading} />

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35 }}
            className="min-w-0 space-y-4 lg:col-span-8"
          >
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`leading-relaxed ${
                  index === 0
                    ? 'text-base font-medium text-slate-900 dark:text-zinc-100 sm:text-lg'
                    : 'text-sm text-slate-600 dark:text-zinc-300 sm:text-base'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="min-w-0 divide-y divide-slate-200/80 border-t border-slate-200/80 dark:divide-white/[0.08] dark:border-white/[0.08] lg:col-span-4"
          >
            {about.facts.map((fact) => (
              <div
                key={fact.label}
                className="group/fact flex items-baseline justify-between gap-4 rounded-lg px-2 py-3 transition-colors hover:bg-blue-500/[0.06] dark:hover:bg-white/[0.03]"
              >
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500 transition-colors group-hover/fact:text-blue-600 dark:text-zinc-400 dark:group-hover/fact:text-blue-400">
                  {fact.label}
                </dt>
                <dd className="text-right text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  {fact.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </SpotlightSection>
  );
}
