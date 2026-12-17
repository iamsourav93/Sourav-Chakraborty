import { ArrowUp } from 'lucide-react';
import { CV_PDF_PATH, profileInfo } from '../data/cvData';

export function Footer() {
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="relative bg-[#101220] text-slate-300 pt-12 pb-10 border-t border-white/[0.08] transition-colors">
      <button
        type="button"
        onClick={scrollToTop}
        data-no-print="true"
        aria-label="Scroll back to top"
        title="Back to top"
        className="absolute -top-5 left-1/2 -translate-x-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--accent-strong)] hover:bg-[var(--accent-hover)] text-white border-4 border-slate-50 dark:border-[#080912] shadow-lg shadow-indigo-950/40 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#080912] cursor-pointer"
      >
        <ArrowUp className="w-4 h-4" aria-hidden="true" />
      </button>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-base font-bold text-white">
            {profileInfo.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {profileInfo.role} · {profileInfo.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs">
          <a
            href={`mailto:${profileInfo.email}`}
            className="hover:text-white transition-colors"
          >
            {profileInfo.email}
          </a>
          <a
            href={profileInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={CV_PDF_PATH}
            download="Sourav-Chakraborty-CV.pdf"
            className="text-[#818cf8] hover:opacity-85 font-medium transition-opacity"
          >
            Download CV (PDF)
          </a>
        </div>
      </div>
    </footer>
  );
}
