import { motion } from 'framer-motion';
import { Code2, Cpu, Layers, PlugZap } from 'lucide-react';
import SectionHeader from './SectionHeader';
import SpotlightSection from './SpotlightSection';
import { portfolioData } from '../data/portfolio';

const SERVICE_ICONS = {
  'frontend-dev': Code2,
  'fullstack-dev': Layers,
  'api-integration': PlugZap,
  'ai-apps': Cpu,
};

export default function Services() {
  const { services } = portfolioData;

  return (
    <SpotlightSection
      id="services"
      className="border-b border-slate-200/70 py-11 dark:border-white/[0.07] sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="What I Do"
          title="Engineering Services."
        />

        <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id] || Code2;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group/srv min-w-0 rounded-xl border-t border-slate-200/80 p-3 pt-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/70 hover:bg-blue-500/[0.04] dark:border-white/[0.09] dark:hover:border-blue-400/60 dark:hover:bg-white/[0.03]"
              >
                <Icon
                  className="mb-2.5 h-5 w-5 text-blue-600 transition-transform duration-200 group-hover/srv:scale-110 dark:text-blue-400"
                  aria-hidden="true"
                />
                <h3 className="font-display text-sm font-bold text-slate-900 transition-colors group-hover/srv:text-blue-700 dark:text-white dark:group-hover/srv:text-blue-300 sm:text-base">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-zinc-300 sm:text-sm">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SpotlightSection>
  );
}
