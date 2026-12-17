import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects, type ProjectCategory, type ProjectItem } from '../data/cvData';

type ProjectFilter = 'all' | ProjectCategory;

const filterTabs: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: `All Systems (${projects.length})` },
  {
    id: 'mobile',
    label: `Mobile Apps (${projects.filter((p) => p.category === 'mobile').length})`,
  },
  {
    id: 'web',
    label: `Web & Portals (${projects.filter((p) => p.category === 'web').length})`,
  },
  {
    id: 'enterprise',
    label: `Enterprise & Gov (${projects.filter((p) => p.category === 'enterprise').length})`,
  },
];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 bg-white dark:bg-[#0b0d18] border-b border-slate-200 dark:border-white/[0.07] transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-white/[0.07]">
          <div>
            <p className="text-xs font-mono text-[var(--accent)] font-medium">
              03. Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Key Projects Delivered
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              Production mobile applications, online portals, micro-finance platforms, and public-sector systems tested and supported across 7+ years. Select any card to view its full QA scope.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-[#101220] rounded-xl border border-slate-200 dark:border-white/[0.08] self-start lg:self-auto"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[var(--accent-strong)] text-white font-semibold shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project, index) => {
            const isHighlightedSpan = filter === 'all' && index === 4;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className={`card-elevated group text-left rounded-2xl p-6 flex flex-col justify-between border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)] cursor-pointer ${
                  isHighlightedSpan
                    ? 'lg:col-span-2 bg-gradient-to-br from-[#6366f1] to-[#4f46e5] text-white border-[#6366f1] shadow-lg shadow-indigo-900/25'
                    : 'bg-slate-50/80 dark:bg-[#101220] hover:bg-white dark:hover:bg-[#15182b] border-slate-200 dark:border-white/[0.08] hover:border-[var(--accent-strong)] hover:shadow-md dark:hover:shadow-black/40'
                }`}
              >
                <div>
                  {/* Quiet 1-line unboxed metadata */}
                  <div
                    className={`flex items-center justify-between gap-3 text-xs ${
                      isHighlightedSpan
                        ? 'text-white/85'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0 truncate">
                      <span
                        className={`font-mono tabular-nums font-medium ${
                          isHighlightedSpan ? 'text-white' : 'text-[var(--accent)]'
                        }`}
                      >
                        {project.period}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{project.platformTag}</span>
                    </div>
                    <ArrowUpRight
                      className={`w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 ${
                        isHighlightedSpan
                          ? 'text-white'
                          : 'text-slate-400 dark:text-slate-500 group-hover:text-[var(--accent)]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3
                    className={`mt-3 font-display text-lg sm:text-xl font-bold tracking-tight transition-colors ${
                      isHighlightedSpan
                        ? 'text-white'
                        : 'text-slate-900 dark:text-white group-hover:text-[var(--accent)]'
                    }`}
                  >
                    {project.name}
                  </h3>

                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isHighlightedSpan
                        ? 'text-white/90'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {project.summary}
                  </p>

                  <p
                    className={`mt-3 text-xs font-mono truncate ${
                      isHighlightedSpan
                        ? 'text-white/80'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {project.qaScope.slice(0, 2).join(' · ')}
                  </p>
                </div>

                <div
                  className={`mt-5 pt-4 border-t flex items-center justify-between gap-4 text-xs ${
                    isHighlightedSpan
                      ? 'border-white/20 text-white/85'
                      : 'border-slate-200/80 dark:border-white/[0.07] text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <span
                    className={`font-semibold ${
                      isHighlightedSpan ? 'text-white' : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {project.organization}
                  </span>
                  <span className="font-mono">
                    {project.ongoing ? 'Active Engagement' : 'Completed'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
