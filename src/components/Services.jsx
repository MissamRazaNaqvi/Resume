import { motion } from 'framer-motion';
import { Code2, Cpu, Layers, PlugZap } from 'lucide-react';
import SectionHeader from './SectionHeader';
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
    <section
      id="services"
      className="border-b border-slate-200/70 py-16 dark:border-white/[0.07] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="What I Do"
          title="Engineering Focus Areas."
          subtitle="Delivering clean frontend architecture, end-to-end MERN applications, API integrations, and AI-enhanced workflows."
        />

        <div className="grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2">
          {services.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id] || Code2;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="min-w-0 border-t border-slate-200/80 pt-6 dark:border-white/[0.09]"
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {service.title}
                  </h3>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                  {service.description}
                </p>

                <p className="mt-3 font-mono text-xs text-slate-500 dark:text-zinc-400">
                  {service.tags.join(' · ')}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
