import { useState } from 'react';
import { ArrowRight, Check, Copy, FileText, Mail, MapPin } from 'lucide-react';
import { heroMetrics, PHOTO_PATH, profileInfo } from '../data/cvData';

interface HeroSectionProps {
  onOpenCvModal: () => void;
}

type BlueprintTab = 'scope' | 'stack' | 'dossier';

export function HeroSection({ onOpenCvModal }: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<BlueprintTab>('scope');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section className="pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-slate-200 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Two-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-medium text-slate-600 mb-4 flex flex-wrap items-center gap-2">
                <span className="text-blue-700 font-semibold">{profileInfo.role}</span>
                <span aria-hidden="true">·</span>
                <span>{profileInfo.location}</span>
                <span aria-hidden="true">·</span>
                <span>ASA Bangladesh</span>
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-slate-900 leading-[1.08] text-balance max-w-2xl">
                Engineering software reliability from requirement analysis to production release.
              </h1>

              <p className="mt-6 text-[15px] sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {profileInfo.summary}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenCvModal}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-800 hover:text-blue-700 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-md"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Inspect Original CV PDF</span>
              </button>
            </div>
          </div>

          {/* Right Column: Architectural QA Dossier Panel */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-xl bg-[#0F1E33] text-slate-100 p-6 sm:p-7 flex flex-col justify-between border border-slate-800">
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-700/70">
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-amber-400">
                      QA Engineering Profile
                    </p>
                    <h2 className="mt-1 font-display text-xl font-semibold text-white tracking-tight">
                      {profileInfo.name}
                    </h2>
                    <p className="text-xs text-slate-300 mt-1">
                      B.Sc in CSE · ACMP 4.0 (IBA, Dhaka University)
                    </p>
                  </div>
                  <div className="w-[84px] h-[88px] rounded-xl bg-slate-800/90 border border-slate-700 overflow-hidden shrink-0 flex items-center justify-center">
                    {!photoError ? (
                      <img
                        src={PHOTO_PATH}
                        alt="Portrait of Sourav Chakraborty, Software Quality Assurance Engineer"
                        referrerPolicy="no-referrer"
                        onError={() => setPhotoError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <span className="font-display text-lg font-bold text-amber-400">
                        SC
                      </span>
                    )}
                  </div>
                </div>

                {/* Interactive Switcher inside Dossier */}
                <div
                  role="tablist"
                  aria-label="Profile dossier views"
                  className="mt-5 grid grid-cols-3 gap-1 p-1 bg-slate-900/80 rounded-lg border border-slate-800"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'scope'}
                    onClick={() => setActiveTab('scope')}
                    className={`px-2.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate ${
                      activeTab === 'scope'
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Testing Scope
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'stack'}
                    onClick={() => setActiveTab('stack')}
                    className={`px-2.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate ${
                      activeTab === 'stack'
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Core Stack
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'dossier'}
                    onClick={() => setActiveTab('dossier')}
                    className={`px-2.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate ${
                      activeTab === 'dossier'
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Direct Info
                  </button>
                </div>

                {/* Tab Content */}
                <div className="mt-5 min-h-[196px]">
                  {activeTab === 'scope' && (
                    <div className="space-y-3 text-sm">
                      <div className="flex items-baseline justify-between gap-4 py-2 border-b border-slate-800">
                        <span className="text-slate-300 font-medium">Execution & Coverage</span>
                        <span className="font-mono text-xs text-slate-400 text-right">
                          Functional · Regression · UAT · E2E
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-2 border-b border-slate-800">
                        <span className="text-slate-300 font-medium">API & Backend</span>
                        <span className="font-mono text-xs text-slate-400 text-right">
                          Payloads · Auth · SQL Validation
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-2 border-b border-slate-800">
                        <span className="text-slate-300 font-medium">Non-Functional QA</span>
                        <span className="font-mono text-xs text-slate-400 text-right">
                          Load · Performance · Security
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-2">
                        <span className="text-slate-300 font-medium">Governance</span>
                        <span className="font-mono text-xs text-slate-400 text-right">
                          BRS / SRS · SDLC · STLC · Agile
                        </span>
                      </div>
                    </div>
                  )}

                  {activeTab === 'stack' && (
                    <div className="space-y-3 text-sm">
                      <div className="flex items-baseline justify-between gap-4 py-2 border-b border-slate-800">
                        <span className="text-slate-300 font-medium">API & Load</span>
                        <span className="font-mono text-xs text-slate-400 text-right">
                          Postman · K6 · JMeter · BlazeMeter
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-2 border-b border-slate-800">
                        <span className="text-slate-300 font-medium">Mobile QA</span>
                        <span className="font-mono text-xs text-slate-400 text-right">
                          Appium · Appium Inspector · Android Studio
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-2 border-b border-slate-800">
                        <span className="text-slate-300 font-medium">Databases</span>
                        <span className="font-mono text-xs text-slate-400 text-right">
                          SQL Server · MySQL · SQLite · IIS DB
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-2">
                        <span className="text-slate-300 font-medium">Code & Tracking</span>
                        <span className="font-mono text-xs text-slate-400 text-right">
                          Java · C · Python · Jira · Bugzilla
                        </span>
                      </div>
                    </div>
                  )}

                  {activeTab === 'dossier' && (
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center justify-between gap-3 py-2 border-b border-slate-800">
                        <span className="text-slate-400 flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Email</span>
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="font-mono text-xs text-slate-200 hover:text-amber-400 inline-flex items-center gap-1.5 transition-colors"
                        >
                          <span>{profileInfo.email}</span>
                          {copiedEmail ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-3 py-2 border-b border-slate-800">
                        <span className="text-slate-400 flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Location</span>
                        </span>
                        <span className="font-mono text-xs text-slate-200">
                          {profileInfo.location}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3 py-2 border-b border-slate-800">
                        <span className="text-slate-400">Languages</span>
                        <span className="font-mono text-xs text-slate-200">
                          English (Pro) · Bangla (Native)
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3 py-2">
                        <span className="text-slate-400">LinkedIn</span>
                        <a
                          href={profileInfo.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs text-amber-400 hover:underline truncate max-w-[200px]"
                        >
                          {profileInfo.linkedinDisplay}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>Current Role: ASA Bangladesh</span>
                <span className="font-mono tabular-nums text-slate-300">11/2023 – Present</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Metric Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-white border border-slate-200 rounded-xl p-5"
            >
              <p className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-slate-900 tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800">{metric.label}</p>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
