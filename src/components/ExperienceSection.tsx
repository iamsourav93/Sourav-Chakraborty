import { useState } from 'react';
import { experiences, type ResponsibilityTag } from '../data/cvData';

type FocusFilter = 'all' | ResponsibilityTag;

const focusOptions: { id: FocusFilter; label: string }[] = [
  { id: 'all', label: 'All Responsibilities' },
  { id: 'testing', label: 'QA & Test Execution' },
  { id: 'automation-api-db', label: 'API, Automation & SQL' },
  { id: 'delivery-process', label: 'Agile, BRS & Delivery' },
];

export function ExperienceSection() {
  const [focus, setFocus] = useState<FocusFilter>('all');

  return (
    <section
      id="experience"
      className="py-16 sm:py-20 bg-slate-50 dark:bg-[#080912] border-b border-slate-200 dark:border-white/[0.07] transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-white/[0.07]">
          <div>
            <p className="text-xs font-mono text-[var(--accent)] font-medium">
              02. Career Timeline
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Professional Experience
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter experience responsibilities"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-[#101220] rounded-xl border border-slate-200 dark:border-white/[0.08] self-start lg:self-auto"
          >
            {focusOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setFocus(option.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  focus === option.id
                    ? 'bg-[var(--accent-strong)] text-white font-semibold shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-6">
          {experiences.map((exp) => {
            const visibleBullets =
              focus === 'all'
                ? exp.bullets
                : exp.bullets.filter((b) => b.category === focus);

            return (
              <article
                key={exp.id}
                className="card-elevated bg-white dark:bg-[#101220] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 hover:border-[var(--accent-strong)]/60"
              >
                {/* Left Column: Organization, Period & Systems Scope */}
                <div className="lg:col-span-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
                      <span className="font-semibold text-[var(--accent)]">
                        {exp.period}
                      </span>
                      <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                        ·
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        {exp.durationLabel}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {exp.company}
                    </p>
                    {exp.companyNote && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {exp.companyNote}
                      </p>
                    )}
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                      {exp.location}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/[0.07] space-y-3">
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Key Systems Covered
                      </p>
                      <p className="mt-1 text-xs font-mono text-slate-700 dark:text-slate-300 leading-relaxed">
                        {exp.systemsScope.join(' · ')}
                      </p>
                    </div>

                    {exp.deployedProducts && (
                      <div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Deployed Enterprise Products
                        </p>
                        <p className="mt-1 text-xs font-mono text-slate-700 dark:text-slate-300 leading-relaxed">
                          {exp.deployedProducts.join(' · ')}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Responsibilities */}
                <div className="lg:col-span-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-white/[0.07]">
                  <p className="text-xs font-mono text-slate-400 dark:text-slate-500 mb-4 tabular-nums">
                    Showing {visibleBullets.length} of {exp.bullets.length} responsibilities
                  </p>
                  {visibleBullets.length > 0 ? (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
                      {visibleBullets.map((item) => (
                        <li
                          key={item.text}
                          className="text-[14.5px] text-slate-700 dark:text-slate-300 leading-relaxed flex items-start gap-3"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 rounded-xs bg-[var(--accent-strong)] shrink-0"
                          />
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-500 dark:text-slate-400 italic">
                      No responsibilities listed under this specific filter for {exp.company}.
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
