import { useState } from 'react';
import { professionalSkills, toolGroups, type ToolDomain } from '../data/cvData';

const domainTabs: { id: ToolDomain; label: string }[] = [
  { id: 'all', label: 'All Tooling' },
  { id: 'testing-api', label: 'API & Load' },
  { id: 'mobile-ide', label: 'Mobile & IDEs' },
  { id: 'databases', label: 'Databases' },
  { id: 'code-web', label: 'Code & Web' },
  { id: 'ops-office', label: 'Tracking & Ops' },
];

export function SkillsSection() {
  const [selectedDomain, setSelectedDomain] = useState<ToolDomain>('all');

  const visibleToolGroups =
    selectedDomain === 'all'
      ? toolGroups
      : toolGroups.filter((group) => group.id === selectedDomain);

  return (
    <section id="skills" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="pb-8 border-b border-slate-200">
          <p className="text-xs font-mono text-blue-700 font-medium">
            03. Capabilities & Toolchain
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Skills & Technologies
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Professional QA Skills */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-lg font-bold text-slate-900 tracking-tight">
              Professional QA Competencies
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Core software quality methodologies applied across agile product teams.
            </p>

            <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200">
              {professionalSkills.map((skill, idx) => (
                <div key={skill.title} className="py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{skill.title}</p>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                        {skill.focus}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Tools & Technologies Matrix */}
          <div className="lg:col-span-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 tracking-tight">
                  Tools & Technologies
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Testing frameworks, databases, languages, and operational utilities.
                </p>
              </div>
            </div>

            <div
              role="group"
              aria-label="Filter tool categories"
              className="mt-4 flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200"
            >
              {domainTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedDomain(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    selectedDomain === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              {visibleToolGroups.map((group) => (
                <div
                  key={group.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-slate-200">
                    <h4 className="font-display text-base font-bold text-slate-900">
                      {group.category}
                    </h4>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {group.items.length} tools
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-medium text-slate-800 leading-relaxed">
                    {group.items.join(' · ')}
                  </p>
                  <p className="mt-2 text-xs text-slate-600">{group.context}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
