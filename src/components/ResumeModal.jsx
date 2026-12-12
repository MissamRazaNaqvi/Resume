import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function ResumeModal({ isOpen, onClose }) {
  const { personal, experience, skills, projects } = portfolioData;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      data-print-resume="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm dark:bg-black/75 print:static print:block print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-900/10 bg-[var(--bg-modal)] p-5 text-slate-700 shadow-2xl dark:border-white/10 dark:text-zinc-200 sm:p-8 print:max-h-none print:border-none print:bg-white print:p-6 print:text-zinc-900 print:shadow-none"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal Controls */}
        <div
          data-print-hidden="true"
          className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/[0.08] pb-4 dark:border-white/[0.08]"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Resume Preview
            </p>
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              Use Print / Save as PDF to export a clean copy directly from your browser.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 bg-slate-100 text-slate-600 transition hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-400 dark:hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div className="space-y-6">
          <header className="border-b border-slate-900/10 pb-4 dark:border-white/10 print:border-zinc-300">
            <h2
              id="resume-modal-title"
              className="font-display text-2xl font-bold text-slate-900 dark:text-white print:text-zinc-900"
            >
              {personal.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-400 print:text-blue-700">
              {personal.roleLine}
            </p>
            <p className="mt-2 text-xs text-slate-600 dark:text-zinc-400 print:text-zinc-600">
              {personal.contact.location} · {personal.contact.email} ·{' '}
              {personal.contact.phone} · {personal.contact.portfolioLabel}
            </p>
          </header>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 print:text-zinc-600">
              Professional Summary
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-zinc-300 print:text-zinc-800">
              {personal.summary}
            </p>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 print:text-zinc-600">
              Experience
            </h3>
            <div className="mt-3 space-y-4">
              {experience.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white print:text-zinc-900">
                      {item.role} — {item.company}
                    </h4>
                    <span className="text-xs text-slate-500 dark:text-zinc-400 print:text-zinc-600">
                      {item.period || item.location}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-slate-700 dark:text-zinc-300 print:text-zinc-700">
                    {item.responsibilities.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 print:text-zinc-600">
              Featured Projects
            </h3>
            <div className="mt-2 space-y-2.5">
              {projects.map((project) => (
                <div key={project.id} className="text-xs">
                  <p className="font-semibold text-slate-900 dark:text-zinc-100 print:text-zinc-900">
                    {project.title}
                  </p>
                  <p className="mt-0.5 text-slate-700 dark:text-zinc-300 print:text-zinc-700">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 print:text-zinc-600">
              Technical Skills
            </h3>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {skills.map((group) => (
                <p
                  key={group.id}
                  className="text-xs text-slate-700 dark:text-zinc-300 print:text-zinc-700"
                >
                  <span className="font-semibold text-slate-900 dark:text-zinc-100 print:text-zinc-900">
                    {group.title}:{' '}
                  </span>
                  {group.items.join(', ')}
                </p>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
