import {
  CheckCircle2,
  FileText,
  Globe,
  Layers,
  Lock,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';

function BrowserChrome({ domain, badge, badgeTone = 'blue' }) {
  const toneClasses =
    badgeTone === 'violet'
      ? 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'
      : badgeTone === 'indigo'
        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
        : 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300';

  return (
    <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 bg-white/90 px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-[#141926]">
      <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-rose-400/70 dark:bg-zinc-600" />
        <span className="h-2 w-2 rounded-full bg-amber-400/70 dark:bg-zinc-600" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/70 dark:bg-zinc-600" />
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full bg-slate-100/90 px-2.5 py-0.5 font-mono text-[10px] text-slate-500 dark:bg-white/[0.05] dark:text-zinc-400">
        <Lock className="h-2.5 w-2.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        <span className="truncate">{domain}</span>
      </div>

      <span className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${toneClasses}`}>
        {badge}
      </span>
    </div>
  );
}

export default function ProjectPreviewMockup({ type }) {
  if (type === 'resume-ai') {
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50/70 dark:border-white/[0.09] dark:from-[#121725] dark:via-[#151c2d] dark:to-[#121725]">
          <BrowserChrome
            domain="interview-ai-frontend-two-kohl.vercel.app"
            badge="Gemini AI"
            badgeTone="blue"
          />

                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-xs font-bold text-slate-900 dark:text-white">
                          ResumeAI Workspace
                        </p>
                        <p className="text-[10px] text-slate-500 dark:text-zinc-400">
                          MERN + PDF Intelligence
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      ATS Ready
                    </span>
                  </div>

                        <div className="mt-4 grid grid-cols-12 gap-2.5">
                          <div className="col-span-5 rounded-xl bg-white/95 p-3 shadow-xs dark:bg-white/[0.04] dark:shadow-none">
                            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-700 dark:text-zinc-300">
                              <FileText className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                              <span>PDF Upload</span>
                            </div>
                              <div className="mt-2.5 space-y-1.5">
                                <div className="h-1.5 w-4/5 rounded-full bg-slate-200 dark:bg-zinc-600/70" />
                                <div className="h-1.5 w-full rounded-full bg-slate-200/80 dark:bg-zinc-600/50" />
                                <div className="h-1.5 w-2/3 rounded-full bg-slate-200/90 dark:bg-zinc-600/60" />
                              </div>
                              <p className="mt-3 font-mono text-[10px] font-medium text-blue-600 dark:text-blue-300">
                                JD Match
                              </p>
                            </div>

                                <div className="col-span-7 space-y-2">
                                  <div className="rounded-xl bg-white/95 p-3 shadow-xs dark:bg-white/[0.04] dark:shadow-none">
                                    <div className="flex items-center justify-between text-[10px] font-semibold text-slate-700 dark:text-zinc-300">
                                      <span>ATS Score Analysis</span>
                                      <span className="font-mono text-blue-600 dark:text-blue-300">Active</span>
                                    </div>
                                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-700/80">
                                      <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-500 dark:to-violet-400" />
                                    </div>
                                  </div>

                                    <div className="grid grid-cols-2 gap-2">
                                      <div className="rounded-xl bg-white/95 p-2.5 shadow-xs dark:bg-white/[0.03] dark:shadow-none">
                                        <span className="block font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                                          Roadmap
                                        </span>
                                        <span className="mt-0.5 block text-[11px] font-semibold text-slate-800 dark:text-zinc-200">
                                          Skills Gap
                                        </span>
                                      </div>
                                      <div className="rounded-xl bg-white/95 p-2.5 shadow-xs dark:bg-white/[0.03] dark:shadow-none">
                                        <span className="block font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                                          Practice
                                        </span>
                                        <span className="mt-0.5 block text-[11px] font-semibold text-slate-800 dark:text-zinc-200">
                                          Interview Q&amp;A
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            );
  }

                            if (type === 'geen') {
    return (
                              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-50 via-sky-50/45 to-indigo-50/65 dark:border-white/[0.09] dark:from-[#121725] dark:via-[#151c2d] dark:to-[#121725]">
                                <BrowserChrome domain="geen.com.sa/ar" badge="Next.js" badgeTone="indigo" />

                                        <div className="p-4 sm:p-5">
                                          <div className="flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-2">
                                              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white">
                                                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                                              </span>
                                              <div>
                                                <p className="font-display text-xs font-bold text-slate-900 dark:text-white">
                                                  GEEN Corporate Platform
                                                </p>
                                                <p className="text-[10px] text-slate-500 dark:text-zinc-400">
                                                  Saudi Arabia · Multilingual UI
                                                </p>
                                              </div>
                                            </div>
                                            <div className="flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700 shadow-xs dark:bg-white/[0.06] dark:text-zinc-200 dark:shadow-none">
                                              <span className="text-blue-600 dark:text-blue-300">EN</span>
                                              <span className="text-slate-300 dark:text-zinc-600">|</span>
                                              <span>العربية</span>
                                            </div>
                                          </div>

                                                  <div className="mt-4 space-y-2.5">
                                                    <div className="rounded-xl bg-white/95 p-3.5 shadow-xs dark:bg-white/[0.04] dark:shadow-none">
                                                      <div className="flex items-center justify-between">
                                                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-blue-300">
                                                          Corporate Hero &amp; Dynamic Sections
                                                        </span>
                                                        <span className="font-mono text-[10px] text-slate-400 dark:text-zinc-500">
                                                          Redux Toolkit
                                                        </span>
                                                      </div>
                                                      <div className="mt-2.5 h-2 w-3/4 rounded-full bg-slate-200 dark:bg-zinc-600/70" />
                                                      <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-slate-100 dark:bg-zinc-700" />
                                                    </div>

                                                    <div className="grid grid-cols-3 gap-2">
                                                      {['REST APIs', 'RTL / LTR', 'Modular UI'].map((label) => (
                                                        <div
                                                          key={label}
                                                          className="rounded-xl bg-white/95 px-2 py-2.5 text-center shadow-xs dark:bg-white/[0.03] dark:shadow-none"
                                                        >
                                                          <Layers className="mx-auto mb-1 h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                                                          <span className="block font-mono text-[10px] font-medium text-slate-700 dark:text-zinc-300">
                                                            {label}
                                                          </span>
                                                        </div>
                                                      ))}
                                                    </div>
                                                  </div>
                                              </div>
      </div>
                                          );
  }

                                          return (
                                            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-50 via-violet-50/40 to-blue-50/60 dark:border-white/[0.09] dark:from-[#121725] dark:via-[#151c2d] dark:to-[#121725]">
                                              <BrowserChrome
                                                domain="pulsarmeasurement.com"
                                                badge="Magento 2 · Hyvä"
                                                badgeTone="violet"
                                              />

                                                      <div className="p-4 sm:p-5">
                                                        <div className="flex items-center justify-between gap-2">
                                                          <div className="flex items-center gap-2">
                                                            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-600 text-white">
                                                              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                                                            </span>
                                                            <div>
                                                              <p className="font-display text-xs font-bold text-slate-900 dark:text-white">
                                                                Pulsar Measurement Storefront
                                                              </p>
                                                              <p className="text-[10px] text-slate-500 dark:text-zinc-400">
                                                                Hyvä Theme · Tailwind CSS
                                                              </p>
                                                            </div>
                                                          </div>
                                                        </div>

                                                            <div className="mt-4 grid grid-cols-12 gap-2.5">
                                                              <div className="col-span-4 space-y-2">
                                                                <div className="rounded-xl bg-white/95 p-2.5 shadow-xs dark:bg-white/[0.04] dark:shadow-none">
                                                                  <span className="block font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                                                                    Catalog
                                                                  </span>
                                                                  <span className="mt-0.5 block text-[11px] font-semibold text-slate-800 dark:text-zinc-200">
                                                                    Industries
                                                                  </span>
                                                                </div>
                                                                <div className="rounded-xl bg-white/95 p-2.5 shadow-xs dark:bg-white/[0.04] dark:shadow-none">
                                                                  <span className="block font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                                                                    Templates
                                                                  </span>
                                                                  <span className="mt-0.5 block text-[11px] font-semibold text-slate-800 dark:text-zinc-200">
                                                                    Hyvä PHP
                                                                  </span>
                                                                </div>
                                                              </div>

                                                                  <div className="col-span-8 rounded-xl bg-white/95 p-3 shadow-xs dark:bg-white/[0.04] dark:shadow-none">
                                                                    <div className="flex items-center justify-between">
                                                                      <span className="font-mono text-[10px] font-semibold text-violet-700 dark:text-violet-300">
                                                                        Product Catalogue &amp; PDP
                                                                      </span>
                                                                      <span className="font-mono text-[10px] text-slate-400 dark:text-zinc-500">
                                                                        Responsive
                                                                      </span>
                                                                    </div>
                                                                      <div className="mt-2.5 grid grid-cols-2 gap-2">
                                                                        <div className="h-14 rounded-lg bg-slate-100/90 p-2 dark:bg-white/[0.04]">
                                                                          <div className="h-2 w-2/3 rounded-full bg-slate-300 dark:bg-zinc-600/80" />
                                                                          <div className="mt-2 h-1.5 w-1/2 rounded-full bg-slate-200 dark:bg-zinc-700" />
                                                                        </div>
                                                                        <div className="h-14 rounded-lg bg-slate-100/90 p-2 dark:bg-white/[0.04]">
                                                                          <div className="h-2 w-3/4 rounded-full bg-slate-300 dark:bg-zinc-600/80" />
                                                                          <div className="mt-2 h-1.5 w-2/5 rounded-full bg-slate-200 dark:bg-zinc-700" />
                                                                        </div>
                                                                      </div>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                              );
}
