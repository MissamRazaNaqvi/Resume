import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Server, X } from 'lucide-react';
import ProjectPreviewMockup from './ProjectPreviewMockup';

function isSafeHttpUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url);
}

export default function ProjectDetailsModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const hasLiveDemo = isSafeHttpUrl(project.liveDemoUrl);
  const hasBackend = isSafeHttpUrl(project.backendUrl);
  const hasGithub = isSafeHttpUrl(project.githubUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm dark:bg-black/75"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-900/10 bg-[var(--bg-modal)] p-5 shadow-2xl dark:border-white/10 sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {project.category}
            </span>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 bg-slate-100 text-slate-600 transition hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-400 dark:hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ProjectPreviewMockup type={project.previewType} />

        <p className="mt-5 text-sm leading-relaxed text-slate-700 dark:text-zinc-300 sm:text-base">
          {project.description}
        </p>

        {project.architectureNote ? (
          <div className="mt-5 rounded-xl border border-slate-900/[0.08] bg-slate-50 p-4 dark:border-white/[0.09] dark:bg-white/[0.03]">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              Architecture Overview
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
              {project.architectureNote}
            </p>
          </div>
        ) : null}

        {project.features?.length ? (
          <div className="mt-6">
            <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              Implemented Capabilities
            </h4>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm text-slate-700 dark:text-zinc-300"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-6">
          <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-zinc-400">
            Technology Stack
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-900/[0.08] bg-slate-100 px-3 py-1 font-mono text-xs text-slate-800 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-900/[0.08] pt-5 dark:border-white/[0.08]">
          {hasLiveDemo ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-500"
            >
              <span>Open Live Demo</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}

          {hasBackend ? (
            <a
              href={project.backendUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-900/12 bg-slate-100 px-5 py-2.5 text-xs font-medium text-slate-800 transition hover:bg-slate-200 dark:border-white/12 dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:bg-white/[0.1]"
            >
              <Server className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span>Backend Service</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}

          {hasGithub ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-900/12 bg-slate-100 px-5 py-2.5 text-xs font-medium text-slate-800 transition hover:bg-slate-200 dark:border-white/12 dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:bg-white/[0.1]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View Repository</span>
            </a>
          ) : null}

          {!hasLiveDemo && !hasGithub ? (
            <span className="font-mono text-xs text-slate-500 dark:text-zinc-400">
              Client engagement — source &amp; internal environments are private.
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
