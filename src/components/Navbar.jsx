import { useEffect, useState } from 'react';
import { Download, FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Navbar({ theme, onToggleTheme, onOpenResume }) {
  const { personal, navigation } = portfolioData;
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const isDark = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navigation.map((item) => item.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navigation]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const renderResumeButton = (isMobile = false) => {
    const baseClasses = isMobile
      ? 'inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600 dark:bg-white dark:text-slate-900 dark:hover:bg-blue-400'
      : 'inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-400';

    if (personal.resumePdfUrl) {
      return (
        <a
          href={personal.resumePdfUrl}
          download
          className={baseClasses}
          onClick={handleNavClick}
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Download Resume</span>
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() => {
          setMobileOpen(false);
          onOpenResume();
        }}
        className={baseClasses}
      >
        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Download Resume</span>
      </button>
    );
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full backdrop-blur-xl transition-all duration-300 ${
        isScrolled
          ? 'border-b border-slate-200/80 bg-[var(--bg-header)] dark:border-white/[0.08]'
          : 'border-b border-transparent bg-[var(--bg-header)]/80'
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group inline-flex items-center gap-0.5 font-display text-xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-100"
          aria-label="Missam Naqvi — Home"
        >
          <span>MN</span>
          <span className="text-blue-600 transition-transform duration-200 group-hover:scale-125 dark:text-blue-400">
            .
          </span>
        </a>

        {/* Clean Borderless Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {navigation.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`relative py-1 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                    {isActive ? (
                      <span
                        className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-blue-600 dark:bg-blue-400"
                        aria-hidden="true"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-200/60 hover:text-slate-950 dark:text-zinc-300 dark:hover:bg-white/[0.08] dark:hover:text-white"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-300" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
            )}
          </button>

          <div className="hidden md:block">{renderResumeButton(false)}</div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-200/60 dark:text-zinc-200 dark:hover:bg-white/[0.08] md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Clean Mobile Drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-200/80 bg-[var(--bg-mobile-drawer)] px-4 pb-6 pt-3 dark:border-white/[0.08] md:hidden"
        >
          <ul className="divide-y divide-slate-200/60 dark:divide-white/[0.06]">
            {navigation.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleNavClick}
                    className={`block py-3 text-sm font-medium transition ${
                      isActive
                        ? 'font-semibold text-blue-600 dark:text-blue-400'
                        : 'text-slate-700 hover:text-slate-950 dark:text-zinc-300 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-2">{renderResumeButton(true)}</div>
        </nav>
      ) : null}
    </header>
  );
}
