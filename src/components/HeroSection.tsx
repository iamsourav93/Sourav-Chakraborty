import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  Check,
  Code2,
  Copy,
  LayoutGrid,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import {
  heroMetrics,
  PHOTO_PATH,
  profileInfo,
  toolGroups,
} from '../data/cvData';

type BlueprintTab = 'scope' | 'stack' | 'dossier';

const metricVisuals = [
  {
    icon: Code2,
    iconBg: 'bg-indigo-500/15 text-indigo-500 dark:text-indigo-400',
  },
  {
    icon: ShieldCheck,
    iconBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  },
  {
    icon: Building2,
    iconBg: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
  },
  {
    icon: Award,
    iconBg: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
  },
];

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<BlueprintTab>('scope');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  const nameParts = profileInfo.name.split(' ');
  const firstName = nameParts[0] || profileInfo.name;
  const lastName = nameParts.slice(1).join(' ');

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
    <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-slate-200 dark:border-white/[0.07] bg-slate-50 dark:bg-[#080912] hero-blueprint-bg overflow-hidden transition-colors">
      {/* Subtle Ambient Radial Glow Behind Portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#6366f1]/10 dark:bg-[#6366f1]/15 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Two-Column Hero Split Inspired by Reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Typographic Hero */}
          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[var(--accent)] font-medium">
              {profileInfo.location} · ASA Bangladesh
            </p>

            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.06] text-slate-900 dark:text-white text-balance">
              {firstName}{' '}
              <span className="text-[var(--accent)]">{lastName}</span>
            </h1>

            <p className="mt-3 font-display text-lg sm:text-xl font-semibold text-slate-700 dark:text-slate-200">
              {profileInfo.role}
            </p>

            <p className="mt-4 text-[15px] sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
              {profileInfo.summary}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[var(--accent-strong)] hover:bg-[var(--accent-hover)] rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-lg shadow-indigo-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#080912]"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-[#101220] border border-slate-200 dark:border-white/10 hover:border-[var(--accent-strong)] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#080912]"
              >
                <span>View Projects</span>
                <LayoutGrid className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              </a>
            </div>

            {/* Quiet Direct Links */}
            <div className="mt-7 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span>Connect via</span>
              <a
                href={`mailto:${profileInfo.email}`}
                aria-label={`Email ${profileInfo.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#101220] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-[var(--accent-strong)] hover:text-[var(--accent)] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{profileInfo.email}</span>
              </a>
              <a
                href={profileInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#101220] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-[var(--accent-strong)] hover:text-[var(--accent)] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column: Circular Indigo Portrait Stage */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[390px] py-3 flex items-center justify-center">
              {/* Subtle Dot Matrix Behind Top-Left of Portrait Stage */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2 left-2 w-32 h-32 opacity-45"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(129, 140, 248, 0.55) 1.5px, transparent 1.5px)',
                  backgroundSize: '12px 12px',
                }}
              />

              {/* Circular Electric Indigo Halo + High-Res Studio Portrait */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[340px] lg:h-[340px] rounded-full bg-gradient-to-br from-[#818cf8] via-[#6366f1] to-[#3730a3] p-1 shadow-[0_0_64px_-12px_rgba(99,102,241,0.45)]">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#101220] flex items-center justify-center">
                  {!photoError ? (
                    <img
                      src={PHOTO_PATH}
                      alt="Portrait of Sourav Chakraborty, Software Quality Assurance Engineer"
                      referrerPolicy="no-referrer"
                      decoding="sync"
                      fetchPriority="high"
                      onError={() => setPhotoError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <span className="font-display text-4xl font-bold text-white">
                      SC
                    </span>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/15 bg-gradient-to-t from-[#080912]/25 via-transparent to-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Unified 4-Column Horizontal Metric Strip */}
        <div className="mt-12 bg-white dark:bg-[#101220] border border-slate-200 dark:border-white/[0.08] rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-white/[0.08] shadow-xl shadow-slate-900/5 dark:shadow-black/40">
          {heroMetrics.map((metric, idx) => {
            const visual = metricVisuals[idx] || metricVisuals[0];
            const IconComponent = visual.icon;
            return (
              <div key={metric.label} className="p-5 sm:p-6 flex items-start gap-3.5">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${visual.iconBg}`}
                >
                  <IconComponent className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {metric.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Lower Split: Interactive QA Profile Dossier + Core Toolchain Snapshot */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: QA Engineering Profile Interactive Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl bg-[#101220] text-slate-100 p-6 border border-white/[0.09] shadow-xl shadow-black/25 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
                  <div>
                    <p className="text-xs font-mono text-[#818cf8]">
                      QA Engineering Profile
                    </p>
                    <h2 className="mt-1 font-display text-lg font-bold text-white tracking-tight">
                      {profileInfo.name}
                    </h2>
                    <p className="text-xs text-slate-300 mt-0.5">
                      B.Sc in CSE · ACMP 4.0 (IBA, Dhaka University)
                    </p>
                  </div>
                </div>

                {/* Interactive Switcher */}
                <div
                  role="tablist"
                  aria-label="Profile dossier views"
                  className="mt-4 grid grid-cols-3 gap-1 p-1 bg-[#171a2e] rounded-lg border border-white/10"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'scope'}
                    onClick={() => setActiveTab('scope')}
                    className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate cursor-pointer ${
                      activeTab === 'scope'
                        ? 'bg-[var(--accent-strong)] text-white font-semibold'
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
                    className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate cursor-pointer ${
                      activeTab === 'stack'
                        ? 'bg-[var(--accent-strong)] text-white font-semibold'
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
                    className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate cursor-pointer ${
                      activeTab === 'dossier'
                        ? 'bg-[var(--accent-strong)] text-white font-semibold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Direct Info
                  </button>
                </div>

                <div className="mt-4 min-h-[168px]">
                  {activeTab === 'scope' && (
                    <div className="space-y-2.5 text-xs sm:text-sm">
                      <div className="flex items-baseline justify-between gap-4 py-1.5 border-b border-white/10">
                        <span className="text-slate-200 font-medium">Execution & Coverage</span>
                        <span className="font-mono text-xs text-slate-300 text-right">
                          Functional · Regression · UAT · E2E
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-1.5 border-b border-white/10">
                        <span className="text-slate-200 font-medium">API & Backend</span>
                        <span className="font-mono text-xs text-slate-300 text-right">
                          Payloads · Auth · SQL Validation
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-1.5 border-b border-white/10">
                        <span className="text-slate-200 font-medium">Non-Functional QA</span>
                        <span className="font-mono text-xs text-slate-300 text-right">
                          Load · Performance · Security
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-1.5">
                        <span className="text-slate-200 font-medium">Governance</span>
                        <span className="font-mono text-xs text-slate-300 text-right">
                          BRS / SRS · SDLC · STLC · Agile
                        </span>
                      </div>
                    </div>
                  )}

                  {activeTab === 'stack' && (
                    <div className="space-y-2.5 text-xs sm:text-sm">
                      <div className="flex items-baseline justify-between gap-4 py-1.5 border-b border-white/10">
                        <span className="text-slate-200 font-medium">API & Load</span>
                        <span className="font-mono text-xs text-slate-300 text-right">
                          Postman · K6 · JMeter · BlazeMeter
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-1.5 border-b border-white/10">
                        <span className="text-slate-200 font-medium">Mobile QA</span>
                        <span className="font-mono text-xs text-slate-300 text-right">
                          Appium · Appium Inspector · Android Studio
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-1.5 border-b border-white/10">
                        <span className="text-slate-200 font-medium">Databases</span>
                        <span className="font-mono text-xs text-slate-300 text-right">
                          SQL Server · MySQL · SQLite · IIS DB
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-1.5">
                        <span className="text-slate-200 font-medium">Code & Tracking</span>
                        <span className="font-mono text-xs text-slate-300 text-right">
                          Java · C · Python · Jira · Bugzilla
                        </span>
                      </div>
                    </div>
                  )}

                  {activeTab === 'dossier' && (
                    <div className="space-y-2.5 text-xs sm:text-sm">
                      <div className="flex items-center justify-between gap-3 py-1.5 border-b border-white/10">
                        <span className="text-slate-300 flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5 text-[#818cf8]" aria-hidden="true" />
                          <span>Email</span>
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="font-mono text-xs text-slate-100 hover:text-[#818cf8] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <span>{profileInfo.email}</span>
                          {copiedEmail ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-3 py-1.5 border-b border-white/10">
                        <span className="text-slate-300 flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[#818cf8]" aria-hidden="true" />
                          <span>Location</span>
                        </span>
                        <span className="font-mono text-xs text-slate-100">
                          {profileInfo.location}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3 py-1.5 border-b border-white/10">
                        <span className="text-slate-300">Languages</span>
                        <span className="font-mono text-xs text-slate-100">
                          English (Pro) · Bangla (Native)
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3 py-1.5">
                        <span className="text-slate-300">LinkedIn</span>
                        <a
                          href={profileInfo.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs text-[#818cf8] hover:underline truncate max-w-[200px]"
                        >
                          {profileInfo.linkedinDisplay}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-white/10 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-400">Current Role</span>
                  <span className="text-slate-100 font-medium text-right">
                    {profileInfo.role}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-400">Organization</span>
                  <span className="font-mono tabular-nums text-slate-300 text-right">
                    ASA Bangladesh · 11/2023 – Present
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Core Competencies & Toolchain Snapshot */}
          <div className="lg:col-span-7 flex">
            <div className="w-full rounded-2xl bg-white dark:bg-[#101220] border border-slate-200 dark:border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-white/10">
                  <div>
                    <p className="text-xs font-mono text-[var(--accent)] font-medium">
                      Technical Footprint
                    </p>
                    <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                      Core QA Toolchain by Domain
                    </h2>
                  </div>
                  <a
                    href="#skills"
                    className="text-xs font-semibold text-[var(--accent)] hover:underline whitespace-nowrap shrink-0"
                  >
                    Full Matrix →
                  </a>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {toolGroups.slice(0, 4).map((group) => (
                    <div
                      key={group.id}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-[#15182b] border border-slate-200/80 dark:border-white/[0.07]"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {group.category}
                        </h3>
                        <span className="font-mono text-xs text-[var(--accent)] tabular-nums shrink-0">
                          {group.items.length} tools
                        </span>
                      </div>
                      <p className="mt-2 font-mono text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {group.items.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 pt-4 border-t border-slate-200 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400">
                Bug tracking & delivery collaboration across Jira, Bugzilla, Trello, and cross-functional Agile sprint teams.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
