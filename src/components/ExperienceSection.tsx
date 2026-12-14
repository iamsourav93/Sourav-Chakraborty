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
    <section id="experience" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-xs font-mono text-blue-700 font-medium">
              01. Career Timeline
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Professional Experience
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter experience responsibilities"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start lg:self-auto"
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

        <div className="divide-y divide-slate-200">
          {experiences.map((exp) => {
            const visibleBullets =
              focus === 'all'
                ? exp.bullets
                : exp.bullets.filter((b) => b.category === focus);

            return (
              <article
                key={exp.id}
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
              >
                {/* Left Column: Organization & Dates */}
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                    {exp.period}
                    {exp.current ? ' · Current Role' : ''}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-slate-900 tracking-tight">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {exp.company}
                  </p>
                  {exp.companyNote && (
                    <p className="text-xs text-slate-500 mt-0.5">{exp.companyNote}</p>
                  )}
                  <p className="mt-2 text-xs text-slate-500">{exp.location}</p>

                  {exp.deployedProducts && (
                    <div className="mt-4 pt-4 border-t border-slate-200">
                      <p className="text-xs font-medium text-slate-500">
                        Deployed Enterprise Products
                      </p>
                      <p className="mt-1 text-xs font-mono text-slate-800 leading-relaxed">
                        {exp.deployedProducts.join(' · ')}
                      </p>
                    </div>
                  )}
                </div>

                {/* Right Column: Responsibilities */}
                <div className="lg:col-span-8">
                  {visibleBullets.length > 0 ? (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
                      {visibleBullets.map((item) => (
                        <li
                          key={item.text}
                          className="text-[15px] text-slate-700 leading-relaxed flex items-start gap-3"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 rounded-xs bg-slate-400 shrink-0"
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
