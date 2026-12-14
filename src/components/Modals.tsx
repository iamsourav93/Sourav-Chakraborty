import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { CV_PDF_PATH, type ProjectItem } from '../data/cvData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0F1E33] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-amber-400 tabular-nums">
              {project.period} · {project.platformTag}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight"
            >
              {project.name}
            </h3>
            <p className="mt-1 text-xs text-slate-300">{project.organization}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 inline-flex items-center justify-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-7 space-y-6">
          <div>
            <h4 className="text-xs font-mono font-semibold text-slate-500">
              System Overview
            </h4>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              {project.summary}
            </p>
          </div>

          <div className="pt-5 border-t border-slate-200">
            <h4 className="text-xs font-mono font-semibold text-slate-500">
              Quality Assurance & Engineering Scope
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.qaScope.map((item) => (
                <li
                  key={item}
                  className="text-sm text-slate-800 flex items-start gap-3 leading-relaxed"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-xs bg-blue-700 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span>
              Status:{' '}
              <strong className="font-semibold text-slate-800">
                {project.ongoing ? 'Active Engagement' : 'Completed'}
              </strong>
            </span>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CvPdfModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvPdfModal({ open, onClose }: CvPdfModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[88vh] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-[#0F1E33] text-white flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h3
              id="cv-modal-title"
              className="font-display text-base sm:text-lg font-bold truncate"
            >
              Sourav Chakraborty — Curriculum Vitae (PDF)
            </h3>
            <p className="text-xs text-slate-300 truncate">
              Original attached CV document
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={CV_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Open Tab</span>
            </a>
            <a
              href={CV_PDF_PATH}
              download="Sourav-Chakraborty-CV.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 inline-flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-100 relative">
          <iframe
            src={CV_PDF_PATH}
            title="Sourav Chakraborty CV PDF Preview"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
