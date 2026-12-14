import { qaLifecycleStages } from '../data/cvData';

export function QaLifecycleSection() {
  return (
    <section
      id="methodology"
      className="py-16 sm:py-20 bg-white dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs font-mono text-[var(--accent)] font-medium">
              01. Quality Engineering Process
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              End-to-End STLC & Delivery Workflow
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
            Structured quality governance applied across Agile sprints, database verification, API validation, and enterprise client rollouts.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800 bg-slate-50/50 dark:bg-slate-900">
          {qaLifecycleStages.map((stage) => (
            <div
              key={stage.step}
              className="p-6 flex flex-col justify-between bg-white dark:bg-slate-900 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <span className="font-mono text-xs font-semibold text-[var(--accent)] tabular-nums">
                    Stage {stage.step}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {stage.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 leading-relaxed">
                  {stage.artifacts.join(' · ')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
