import { useEffect, useRef, useState } from 'react';
import { Download, X, ZoomIn, ZoomOut } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { CV_PDF_PATH, type ProjectItem } from '../data/cvData';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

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

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl bg-white dark:bg-[#101220] rounded-2xl border border-slate-200 dark:border-white/[0.09] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#101220] text-white px-6 py-5 flex items-start justify-between gap-4 border-b border-white/[0.08]">
              <div>
                <p className="font-mono text-xs text-[#818cf8] tabular-nums">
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
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 inline-flex items-center justify-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-6">
              <div>
                <h4 className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
                  System Overview
                </h4>
                <p className="mt-2 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="pt-5 border-t border-slate-200 dark:border-white/[0.08]">
                <h4 className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
                  Quality Assurance & Engineering Scope
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.qaScope.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-slate-800 dark:text-slate-200 flex items-start gap-3 leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-xs bg-[var(--accent-strong)] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-white/[0.08] flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>
                  Status:{' '}
                  <strong className="font-semibold text-slate-800 dark:text-slate-200">
                    {project.ongoing ? 'Active Engagement' : 'Completed'}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-[#171a2e] hover:bg-slate-200 dark:hover:bg-[#1e223b] rounded-lg transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface CvPdfModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvPdfModal({ open, onClose }: CvPdfModalProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [zoom, setZoom] = useState<number>(1.15);
  const [loading, setLoading] = useState<boolean>(false);
  const [renderError, setRenderError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;

    async function renderPdf() {
      setLoading(true);
      setRenderError(null);

      try {
        const response = await fetch(CV_PDF_PATH);
        if (!response.ok) {
          throw new Error(`Failed to load CV PDF (${response.status})`);
        }
        const buffer = await response.arrayBuffer();
        const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
        const pdfDoc = await loadingTask.promise;

        if (cancelled) return;
        setNumPages(pdfDoc.numPages);

        const container = containerRef.current;
        if (!container) return;
        container.innerHTML = '';

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
          const page = await pdfDoc.getPage(pageNum);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: zoom });
          const renderViewport = page.getViewport({ scale: zoom * dpr });

          const pageWrapper = document.createElement('div');
          pageWrapper.className =
            'bg-white shadow-md border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden mx-auto';
          pageWrapper.style.width = `${Math.floor(baseViewport.width)}px`;

          const canvas = document.createElement('canvas');
          canvas.width = Math.floor(renderViewport.width);
          canvas.height = Math.floor(renderViewport.height);
          canvas.style.width = `${Math.floor(baseViewport.width)}px`;
          canvas.style.height = `${Math.floor(baseViewport.height)}px`;
          canvas.className = 'block';

          const ctx = canvas.getContext('2d');
          if (ctx) {
            await page.render({
              canvasContext: ctx,
              canvas,
              viewport: renderViewport,
            }).promise;
          }

          pageWrapper.appendChild(canvas);
          container.appendChild(pageWrapper);
        }
      } catch (err) {
        if (!cancelled) {
          setRenderError(
            err instanceof Error
              ? err.message
              : 'Unable to render the PDF preview in this browser.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    renderPdf();

    return () => {
      cancelled = true;
    };
  }, [open, zoom]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cv-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-5xl h-[88vh] bg-white dark:bg-[#101220] rounded-2xl border border-slate-200 dark:border-white/[0.09] shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#101220] text-white flex items-center justify-between gap-4 shrink-0 border-b border-white/[0.08]">
              <div className="min-w-0">
                <h3
                  id="cv-modal-title"
                  className="font-display text-base sm:text-lg font-bold truncate"
                >
                  Sourav Chakraborty — Curriculum Vitae (PDF)
                </h3>
                <p className="text-xs text-slate-300 truncate font-mono tabular-nums">
                  {numPages > 0
                    ? `${numPages} Pages · Original CV Document`
                    : 'Original attached CV document'}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="hidden sm:flex items-center gap-1 bg-white/10 rounded-lg p-1 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
                    aria-label="Zoom out"
                    className="p-1.5 text-slate-200 hover:text-white hover:bg-white/10 rounded-md transition-colors cursor-pointer"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-2 text-xs font-mono tabular-nums text-slate-200">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(1.9, +(z + 0.15).toFixed(2)))}
                    aria-label="Zoom in"
                    className="p-1.5 text-slate-200 hover:text-white hover:bg-white/10 rounded-md transition-colors cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                </div>

                <a
                  href={CV_PDF_PATH}
                  download="Sourav-Chakraborty-CV.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[var(--accent-strong)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-100 dark:bg-[#080912] overflow-auto p-4 sm:p-6">
              {loading && (
                <div className="py-16 text-center text-sm text-slate-600 dark:text-slate-300">
                  Rendering CV preview...
                </div>
              )}

              {renderError && (
                <div className="max-w-md mx-auto my-12 bg-white dark:bg-[#101220] border border-slate-200 dark:border-white/[0.08] rounded-xl p-6 text-center space-y-4">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    Could not display inline PDF preview
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {renderError}
                  </p>
                  <a
                    href={CV_PDF_PATH}
                    download="Sourav-Chakraborty-CV.pdf"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[var(--accent-strong)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download PDF Directly</span>
                  </a>
                </div>
              )}

              <div
                ref={containerRef}
                className={`space-y-6 ${loading || renderError ? 'hidden' : 'block'}`}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
