import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { portfolioData } from '../data/portfolio';

export default function About() {
  const { about, personal } = portfolioData;

  return (
    <section
      id="about"
      className="border-b border-slate-200/70 py-16 dark:border-white/[0.07] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About"
          title={about.heading}
          subtitle={`${personal.roleLine} — based in ${personal.location}.`}
        />

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="min-w-0 space-y-5 lg:col-span-7"
          >
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`leading-relaxed ${
                  index === 0
                    ? 'text-lg font-medium text-slate-900 dark:text-zinc-100 sm:text-xl'
                    : 'text-sm text-slate-600 dark:text-zinc-300 sm:text-base'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Clean Borderless Highlights (Hairline dividers only, no boxes) */}
          <motion.dl
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:col-span-5"
          >
            {about.highlights.map((item) => (
              <div
                key={item.label}
                className="min-w-0 border-t border-slate-200/80 pt-4 dark:border-white/[0.09]"
              >
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  {item.label}
                </dt>
                <dd className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {item.value}
                </dd>
                <dd className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                  {item.detail}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
