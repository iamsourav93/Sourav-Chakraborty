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
    <section id="projects" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-xs font-mono text-blue-700 font-medium">
              03. Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Key Projects Delivered
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              Production mobile applications, online portals, micro-finance platforms, and public-sector systems tested and supported across 7+ years. Select any card to view its full QA scope.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start lg:self-auto"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento / Architectural Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project, index) => {
            const isHighlightedSpan = filter === 'all' && index === 4;
            const displayIndex = String(index + 1).padStart(2, '0');
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className={`group text-left bg-slate-50/70 hover:bg-white border border-slate-200 hover:border-blue-700 rounded-xl p-6 flex flex-col justify-between transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                  isHighlightedSpan ? 'lg:col-span-2 bg-white' : ''
                }`}
              >
                <div>
                  {/* Quiet 1-line unboxed metadata */}
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                    <div className="flex items-center gap-2 min-w-0 truncate">
                      <span className="font-mono tabular-nums text-slate-400">
                        {displayIndex}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span className="font-mono tabular-nums text-blue-700 font-medium">
                        {project.period}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{project.platformTag}</span>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-slate-400 group-hover:text-blue-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-slate-900 tracking-tight group-hover:text-blue-700 transition-colors">
                    {project.name}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {project.summary}
                  </p>

                  <p className="mt-3 text-xs font-mono text-slate-500 truncate">
                    {project.qaScope.slice(0, 2).join(' · ')}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-4 text-xs text-slate-500">
                  <span className="font-semibold text-slate-800">{project.organization}</span>
                  <span className="font-mono text-slate-500">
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
