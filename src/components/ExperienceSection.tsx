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
    <section id="experience" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-xs font-mono text-blue-700 font-medium">
              02. Career Timeline
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Professional Experience
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter experience responsibilities"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg border border-slate-200 self-start lg:self-auto"
          >
            {focusOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setFocus(option.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  focus === option.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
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
                className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
              >
                {/* Left Column: Organization, Period & Systems Scope */}
                <div className="lg:col-span-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
                      <span className="font-semibold text-blue-700">{exp.period}</span>
                      <span aria-hidden="true" className="text-slate-400">·</span>
                      <span className="text-slate-500">{exp.durationLabel}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-bold text-slate-900 tracking-tight">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {exp.company}
                    </p>
                    {exp.companyNote && (
                      <p className="text-xs text-slate-500 mt-0.5">{exp.companyNote}</p>
                    )}
                    <p className="mt-2 text-xs text-slate-500">{exp.location}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Key Systems Covered
                      </p>
                      <p className="mt-1 text-xs font-mono text-slate-700 leading-relaxed">
                        {exp.systemsScope.join(' · ')}
                      </p>
                    </div>

                    {exp.deployedProducts && (
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          Deployed Enterprise Products
                        </p>
                        <p className="mt-1 text-xs font-mono text-slate-700 leading-relaxed">
                          {exp.deployedProducts.join(' · ')}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Responsibilities */}
                <div className="lg:col-span-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                  <p className="text-xs font-mono text-slate-400 mb-4 tabular-nums">
                    Showing {visibleBullets.length} of {exp.bullets.length} responsibilities
                  </p>
                  {visibleBullets.length > 0 ? (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
                      {visibleBullets.map((item) => (
                        <li
                          key={item.text}
                          className="text-[14.5px] text-slate-700 leading-relaxed flex items-start gap-3"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 rounded-xs bg-blue-700/70 shrink-0"
                          />
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-500 italic">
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
