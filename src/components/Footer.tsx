import { CV_PDF_PATH, profileInfo } from '../data/cvData';

export function Footer() {
  return (
    <footer className="bg-[#0F1E33] text-slate-300 py-10 border-t border-slate-800">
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
            className="text-amber-400 hover:text-amber-300 font-medium transition-colors"
          >
            Download CV (PDF)
          </a>
        </div>
      </div>
    </footer>
  );
}
