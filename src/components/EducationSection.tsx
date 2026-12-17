import { educationAndCertifications } from '../data/cvData';

export function EducationSection() {
  const academics = educationAndCertifications.filter((item) => item.type === 'academic');
  const certifications = educationAndCertifications.filter(
    (item) => item.type === 'certification'
  );

  return (
    <section
      id="education"
      className="py-16 sm:py-20 bg-white dark:bg-[#0b0d18] border-b border-slate-200 dark:border-white/[0.07] transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="pb-8 border-b border-slate-200 dark:border-white/[0.07]">
          <p className="text-xs font-mono text-[var(--accent)] font-medium">
            05. Credentials
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Education & Certifications
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Left: Academic Degrees */}
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white tracking-tight mb-4">
              Academic Degrees
            </h3>
            <div className="space-y-4">
              {academics.map((item) => (
                <div
                  key={item.title}
                  className="card-elevated bg-slate-50/70 dark:bg-[#101220] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-5 hover:border-[var(--accent-strong)]"
                >
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                      {item.score}
                    </span>
                    <span className="font-mono tabular-nums">{item.period}</span>
                  </div>
                  <h4 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                    {item.institution}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                    {item.location}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Certifications & Specialized Training */}
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white tracking-tight mb-4">
              Certifications & Specialized Training
            </h3>
            <div className="space-y-4">
              {certifications.map((item) => (
                <div
                  key={item.title}
                  className="card-elevated bg-slate-50/70 dark:bg-[#101220] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-5 hover:border-[var(--accent-strong)]"
                >
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[var(--accent)]">
                      {item.credentialLabel}
                    </span>
                    <span className="font-mono tabular-nums">{item.period}</span>
                  </div>
                  <h4 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                    {item.institution}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                    {item.location}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
