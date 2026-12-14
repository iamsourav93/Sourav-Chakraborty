import { educationAndCertifications } from '../data/cvData';

export function EducationSection() {
  const academics = educationAndCertifications.filter((item) => item.type === 'academic');
  const certifications = educationAndCertifications.filter(
    (item) => item.type === 'certification'
  );

  return (
    <section id="education" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="pb-8 border-b border-slate-200">
          <p className="text-xs font-mono text-blue-700 font-medium">
            05. Credentials
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Education & Certifications
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Certifications & Training */}
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900 tracking-tight mb-4">
              Certifications & Specialized Training
            </h3>
            <div className="space-y-4">
              {certifications.map((item) => (
                <div
                  key={item.title}
                  className="bg-slate-50/70 border border-slate-200 rounded-xl p-5"
                >
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                    <span className="font-semibold text-blue-700">
                      {item.credentialLabel}
                    </span>
                    <span className="font-mono tabular-nums">{item.period}</span>
                  </div>
                  <h4 className="mt-2 font-display text-base font-bold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-slate-700">{item.institution}</p>
                  <p className="mt-1.5 text-xs text-slate-500">{item.location}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Education */}
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900 tracking-tight mb-4">
              Academic Degrees
            </h3>
            <div className="space-y-4">
              {academics.map((item) => (
                <div
                  key={item.title}
                  className="bg-slate-50/70 border border-slate-200 rounded-xl p-5"
                >
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-800 tabular-nums">
                      {item.score}
                    </span>
                    <span className="font-mono tabular-nums">{item.period}</span>
                  </div>
                  <h4 className="mt-2 font-display text-base font-bold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-slate-700">{item.institution}</p>
                  <p className="mt-1.5 text-xs text-slate-500">{item.location}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
