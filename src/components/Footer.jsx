import SpotlightSection from './SpotlightSection';
import { portfolioData } from '../data/portfolio';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const { personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <SpotlightSection as="footer" className="bg-[var(--bg-canvas)] py-7">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <a
            href="#home"
            className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-zinc-100"
          >
            MN<span className="text-blue-600 dark:text-blue-400">.</span>
          </a>
          <p className="text-xs text-slate-600 dark:text-zinc-400">
            Designed &amp; Developed by {personal.name}.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-600 dark:text-zinc-400">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-blue-600 dark:hover:text-zinc-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-xs text-slate-500 dark:text-zinc-400">
          &copy; {currentYear} {personal.name}. All rights reserved.
        </p>
      </div>
    </SpotlightSection>
  );
}
