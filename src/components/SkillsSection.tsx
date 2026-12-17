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
    <section
      id="skills"
      className="py-16 sm:py-20 bg-slate-50 dark:bg-[#080912] border-b border-slate-200 dark:border-white/[0.07] transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="pb-8 border-b border-slate-200 dark:border-white/[0.07]">
          <p className="text-xs font-mono text-[var(--accent)] font-medium">
            04. Capabilities & Toolchain
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Skills & Technologies
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Professional QA Skills */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              Professional QA Competencies
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Core software quality methodologies applied across agile product teams.
            </p>

            <div className="mt-6 bg-white dark:bg-[#101220] border border-slate-200 dark:border-white/[0.08] rounded-2xl divide-y divide-slate-200 dark:divide-white/[0.07] overflow-hidden">
              {professionalSkills.map((skill, idx) => (
                <div
                  key={skill.title}
                  className="p-4 sm:px-5 hover:bg-slate-50 dark:hover:bg-[#15182b] transition-colors"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[var(--accent)] font-semibold tabular-nums">
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {skill.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {skill.focus}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Structured Tools & Technologies Matrix */}
          <div className="lg:col-span-7">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                Tools & Technologies
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Testing frameworks, databases, languages, and operational utilities.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter tool categories"
              className="mt-4 flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-[#101220] rounded-xl border border-slate-200 dark:border-white/[0.08]"
            >
              {domainTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedDomain(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedDomain === tab.id
                      ? 'bg-[var(--accent-strong)] text-white font-semibold shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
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
                  className="bg-white dark:bg-[#101220] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-slate-200 dark:border-white/[0.07]">
                    <div>
                      <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {group.category}
                      </h4>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {group.context}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[var(--accent)] tabular-nums shrink-0">
                      {group.items.length} tools
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {group.items.map((tool) => (
                      <div
                        key={tool}
                        className="px-3 py-2 bg-slate-50 dark:bg-[#15182b] border border-slate-200/80 dark:border-white/[0.07] rounded-lg text-xs font-medium text-slate-800 dark:text-slate-200 truncate"
                        title={tool}
                      >
                        {tool}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
