import { qaLifecycleStages } from '../data/cvData';

export function QaLifecycleSection() {
  return (
    <section
      id="methodology"
      className="py-16 sm:py-20 bg-white border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-xs font-mono text-blue-700 font-medium">
              01. Quality Engineering Process
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              End-to-End STLC & Delivery Workflow
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            Structured quality governance applied across Agile sprints, database verification, API validation, and enterprise client rollouts.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200 bg-slate-50/50">
          {qaLifecycleStages.map((stage) => (
            <div key={stage.step} className="p-6 flex flex-col justify-between bg-white">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                    Stage {stage.step}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 tracking-tight">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {stage.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <p className="text-xs font-mono text-slate-500 leading-relaxed">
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
