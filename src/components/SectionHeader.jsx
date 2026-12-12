import { motion } from 'framer-motion';

export default function SectionHeader({ index, eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="mb-7 max-w-2xl sm:mb-9"
    >
      <p className="mb-1.5 flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
        <span>{index}</span>
        <span className="text-slate-300 dark:text-zinc-600" aria-hidden="true">/</span>
        <span className="text-slate-500 dark:text-zinc-400">{eyebrow}</span>
      </p>
      <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-100 sm:text-3xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
