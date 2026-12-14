import { useState, type FormEvent } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, Download, ExternalLink, FileText, Mail, Send } from 'lucide-react';
import { CV_PDF_PATH, profileInfo, references } from '../data/cvData';

interface ContactAndReferencesSectionProps {
  onOpenCvModal: () => void;
}

export function ContactAndReferencesSection({
  onOpenCvModal,
}: ContactAndReferencesSectionProps) {
  const [copiedTarget, setCopiedTarget] = useState<string | null>(null);
  const [showPersonalDossier, setShowPersonalDossier] = useState(false);

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [composedMailto, setComposedMailto] = useState<string | null>(null);

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(id);
      setTimeout(() => setCopiedTarget(null), 2000);
    } catch {
      setCopiedTarget(null);
    }
  };

  const handleComposeSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setFormError('Please enter your name, email, and message before preparing the email.');
      return;
    }
    setFormError(null);
    const finalSubject = subject.trim() || `Portfolio Inquiry from ${senderName.trim()}`;
    const bodyText = `Name: ${senderName.trim()}\nReply-To: ${senderEmail.trim()}\n\n${message.trim()}`;
    const mailtoUrl = `mailto:${profileInfo.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(bodyText)}`;
    setComposedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="pb-8 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-blue-700 font-medium">
              05. References & Contact
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Connect & Verify
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenCvModal}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View PDF Resume</span>
            </button>
            <a
              href={CV_PDF_PATH}
              download="Sourav-Chakraborty-CV.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0F1E33] hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Direct Message Composer */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Send a Direct Inquiry
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Prepare a pre-addressed email to{' '}
                <span className="font-mono text-slate-800">{profileInfo.email}</span> or copy the contact details directly.
              </p>

              <form onSubmit={handleComposeSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g., Hiring Manager"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Software Quality Assurance Opportunity"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, project scope, or interview availability..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700 resize-y"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {formError}
                  </p>
                )}

                {composedMailto && (
                  <p className="text-xs text-slate-700">
                    Email client launched. If it did not open automatically,{' '}
                    <a
                      href={composedMailto}
                      className="font-semibold text-blue-700 underline"
                    >
                      click here to open your mail app
                    </a>
                    .
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Email Client</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(profileInfo.email, 'primary-email')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-blue-700 transition-colors"
                  >
                    {copiedTarget === 'primary-email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                        <span>Copied {profileInfo.email}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy {profileInfo.email}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right: Direct Channels, References & Personal Details */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Channels */}
            <div className="border border-slate-200 rounded-xl p-6 bg-white">
              <h3 className="font-display text-base font-bold text-slate-900">
                Direct Contact & Profiles
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3 py-2 border-b border-slate-100">
                  <dt className="text-slate-500">Email</dt>
                  <dd className="font-mono text-xs text-slate-900">
                    <a
                      href={`mailto:${profileInfo.email}`}
                      className="hover:text-blue-700 underline-offset-4 hover:underline"
                    >
                      {profileInfo.email}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2 border-b border-slate-100">
                  <dt className="text-slate-500">LinkedIn</dt>
                  <dd className="font-mono text-xs text-slate-900">
                    <a
                      href={profileInfo.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-700 hover:underline"
                    >
                      <span>{profileInfo.linkedinDisplay}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2 border-b border-slate-100">
                  <dt className="text-slate-500">Location</dt>
                  <dd className="text-xs font-medium text-slate-800">{profileInfo.location}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2">
                  <dt className="text-slate-500">Languages</dt>
                  <dd className="text-xs font-medium text-slate-800">
                    {profileInfo.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}
                  </dd>
                </div>
              </dl>
            </div>

            {/* References */}
            <div className="border border-slate-200 rounded-xl p-6 bg-white">
              <h3 className="font-display text-base font-bold text-slate-900">
                Professional References
              </h3>
              <div className="mt-4 divide-y divide-slate-100">
                {references.map((ref) => (
                  <div key={ref.email} className="py-3 first:pt-0 last:pb-0">
                    <p className="text-sm font-bold text-slate-900">{ref.name}</p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {ref.title} · {ref.organization}
                    </p>
                    <div className="mt-2 flex items-center gap-4">
                      <a
                        href={`mailto:${ref.email}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-blue-700 hover:underline"
                      >
                        <Mail className="w-3 h-3" aria-hidden="true" />
                        <span>{ref.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(ref.email, ref.email)}
                        className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800"
                        aria-label={`Copy email for ${ref.name}`}
                      >
                        {copiedTarget === ref.email ? (
                          <Check className="w-3 h-3 text-emerald-700" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3 h-3" aria-hidden="true" />
                        )}
                        <span>{copiedTarget === ref.email ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Expandable Personal Details from CV */}
            <div className="border border-slate-200 rounded-xl bg-slate-50">
              <button
                type="button"
                onClick={() => setShowPersonalDossier((prev) => !prev)}
                aria-expanded={showPersonalDossier}
                className="w-full px-6 py-4 flex items-center justify-between text-left text-sm font-semibold text-slate-900 hover:bg-slate-100/70 rounded-xl transition-colors"
              >
                <span>Personal Details & Permanent Address</span>
                {showPersonalDossier ? (
                  <ChevronUp className="w-4 h-4 text-slate-500" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-500" aria-hidden="true" />
                )}
              </button>

              {showPersonalDossier && (
                <dl className="px-6 pb-5 pt-2 border-t border-slate-200 space-y-2.5 text-xs">
                  {profileInfo.personalDetails.map((detail) => (
                    <div
                      key={detail.label}
                      className="flex flex-col sm:flex-row sm:justify-between gap-1 py-1"
                    >
                      <dt className="text-slate-500">{detail.label}</dt>
                      <dd className="font-medium text-slate-800 sm:text-right">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
