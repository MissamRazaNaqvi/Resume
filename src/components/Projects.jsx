import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Info, Server } from 'lucide-react';
import SectionHeader from './SectionHeader';
import ProjectPreviewMockup from './ProjectPreviewMockup';
import ProjectDetailsModal from './ProjectDetailsModal';
import { portfolioData } from '../data/portfolio';

function isSafeHttpUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url);
}

export default function Projects() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/70 bg-[var(--bg-section-alt)] py-16 dark:border-white/[0.07] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Featured Projects"
          title="Selected Work & Case Studies."
          subtitle="Full-stack AI applications, multilingual corporate interfaces, and Magento 2 / Hyvä storefronts."
        />

        <div className="divide-y divide-slate-200/80 dark:divide-white/[0.08]">
          {projects.map((project, idx) => {
            const hasLiveDemo = isSafeHttpUrl(project.liveDemoUrl);
            const hasBackend = isSafeHttpUrl(project.backendUrl);
            const hasGithub = isSafeHttpUrl(project.githubUrl);
            const isReversed = idx % 2 === 1;
            const numberLabel = String(idx + 1).padStart(2, '0');

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group grid items-center gap-8 py-12 first:pt-2 last:pb-2 lg:grid-cols-12 lg:gap-12"
              >
                    {/* Browser Preview Column */}
                    <div
                      className={`min-w-0 lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'
                        }`}
                    >
                      <div className="transition duration-300 group-hover:-translate-y-1">
                        <ProjectPreviewMockup type={project.previewType} />
                      </div>
                    </div>

                      {/* Editorial Case Study Column */}
                      <div
                        className={`min-w-0 lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'
                          }`}
                      >
                        <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                          <span className="text-slate-400 dark:text-zinc-500">
                            {numberLabel}
                          </span>
                          <span aria-hidden="true">/</span>
                          <span>{project.category}</span>
                        </div>

                          <h3 className="mt-2 font-display text-xl font-extrabold leading-snug text-slate-900 dark:text-white sm:text-2xl">
                            {project.title}
                          </h3>

                            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-300 sm:text-base">
                              {project.description}
                            </p>

                            {project.features?.length ? (
                                <ul className="mt-4 grid grid-cols-1 gap-x-5 gap-y-1.5 text-xs text-slate-600 dark:text-zinc-300 sm:grid-cols-2">
                                  {project.features.slice(0, 4).map((feature) => (
                                    <li key={feature} className="flex items-start gap-2">
                                      <span
                                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"
                                        aria-hidden="true"
                                      />
                                      <span>{feature}</span>
                                    </li>
                                  ))}
                                </ul>
                  ) : null}

                                {/* Minimal Tech Pills */}
                                  <div className="mt-5 flex flex-wrap gap-1.5">
                                    {project.technologies.map((tech) => (
                                      <span
                                        key={tech}
                                        className="rounded-full bg-blue-600/[0.08] px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700 dark:bg-blue-400/10 dark:text-blue-300"
                                      >
                                        {tech}
                                      </span>
                                    ))}
                                  </div>

                                    {/* Clean Action Row */}
                                    <div className="mt-6 flex flex-wrap items-center gap-4">
                                      {hasLiveDemo ? (
                                        <a
                                          href={project.liveDemoUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 text-xs font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:from-blue-500 hover:to-indigo-500"
                                        >
                                          <span>Live Demo</span>
                                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                        </a>
                                      ) : null}

                                      {hasBackend ? (
                                        <a
                                          href={project.backendUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-slate-700 underline-offset-4 transition hover:text-blue-600 hover:underline dark:text-zinc-300 dark:hover:text-blue-400"
                                        >
                                          <Server className="h-3.5 w-3.5" aria-hidden="true" />
                                          <span>Backend API</span>
                                        </a>
                                      ) : null}

                                      {hasGithub ? (
                                        <a
                                          href={project.githubUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-slate-700 transition hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400"
                                        >
                                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                                          <span>GitHub</span>
                                        </a>
                                      ) : null}

                                      <button
                                        type="button"
                                        onClick={() => setSelectedProject(project)}
                                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-slate-700 underline-offset-4 transition hover:text-blue-600 hover:underline dark:text-zinc-300 dark:hover:text-blue-400"
                                      >
                                        <Info className="h-3.5 w-3.5" aria-hidden="true" />
                                        <span>Case Study &amp; Details</span>
                                      </button>
                                    </div>
                                  </div>
                                </motion.article>
                                );
          })}
                              </div>
      </div>

                          <ProjectDetailsModal
                            project={selectedProject}
                            onClose={() => setSelectedProject(null)}
                          />
                        </section>
                        );
}
