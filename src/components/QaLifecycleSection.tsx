import { qaLifecycleStages } from '../data/cvData';

export function QaLifecycleSection() {
  return (
    <section
      id="methodology"
      className="py-16 sm:py-20 bg-white dark:bg-[#0b0d18] border-b border-slate-200 dark:border-white/[0.07] transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-white/[0.07]">
          <div>
            <p className="text-xs font-mono text-[var(--accent)] font-medium">
              01. Quality Engineering Process
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              End-to-End STLC & Delivery Workflow
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
            Structured quality governance applied across Agile sprints, database verification, API validation, and enterprise client rollouts.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-white/[0.08] rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-white/[0.08] bg-slate-50/70 dark:bg-[#101220]">
          {qaLifecycleStages.map((stage, idx) => {
            const isLeadStage = idx === 0;
            return (
              <div
                key={stage.step}
                className={`p-6 flex flex-col justify-between transition-colors ${
                  isLeadStage
                    ? 'bg-gradient-to-br from-[#6366f1] to-[#4f46e5] text-white'
                    : 'bg-white dark:bg-[#101220] hover:bg-slate-50 dark:hover:bg-[#15182b]'
                }`}
              >
                <div>
                  <div
                    className={`flex items-center justify-between gap-2 pb-4 border-b ${
                      isLeadStage
                        ? 'border-white/20'
                        : 'border-slate-100 dark:border-white/[0.07]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isLeadStage ? 'text-white/90' : 'text-[var(--accent)]'
                      }`}
                    >
                      Stage {stage.step}
                    </span>
                  </div>
                  <h3
                    className={`mt-4 font-display text-lg font-bold tracking-tight ${
                      isLeadStage ? 'text-white' : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {stage.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isLeadStage
                        ? 'text-white/90'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {stage.summary}
                  </p>
                </div>

                <div
                  className={`mt-6 pt-4 border-t ${
                    isLeadStage
                      ? 'border-white/20'
                      : 'border-slate-100 dark:border-white/[0.07]'
                  }`}
                >
                  <p
                    className={`text-xs font-mono leading-relaxed ${
                      isLeadStage
                        ? 'text-white/85'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {stage.artifacts.join(' · ')}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
