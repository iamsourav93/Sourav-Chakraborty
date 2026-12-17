import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { profileInfo, references } from '../data/cvData';

export function ContactAndReferencesSection() {
  const [copiedTarget, setCopiedTarget] = useState<string | null>(null);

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
      setTimeout(() => setCopiedTarget(null), 2200);
    } catch {
      setCopiedTarget(null);
    }
  };

  const buildFormattedInquiry = () => {
    const finalSubject =
      subject.trim() || `Portfolio Inquiry from ${senderName.trim()}`;
    const bodyText = `Name: ${senderName.trim()}\nReply-To: ${senderEmail.trim()}\n\n${message.trim()}`;
    return { finalSubject, bodyText };
  };

  const handleComposeSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setFormError(
        'Please enter your name, email, and message before preparing the email.'
      );
      return;
    }
    setFormError(null);
    const { finalSubject, bodyText } = buildFormattedInquiry();
    const mailtoUrl = `mailto:${profileInfo.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(bodyText)}`;
    setComposedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 bg-slate-50 dark:bg-[#080912] transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="pb-8 border-b border-slate-200 dark:border-white/[0.07]">
          <p className="text-xs font-mono text-[var(--accent)] font-medium">
            06. References & Contact
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Connect & Verify
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Direct Message Composer */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-[#101220] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Send a Direct Inquiry
              </h3>

              <form onSubmit={handleComposeSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g., Hiring Manager"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-[#15182b] border border-slate-300 dark:border-white/10 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-[#171a2e] focus:outline-none focus:ring-2 focus:ring-[var(--accent-strong)] focus:border-[var(--accent-strong)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-[#15182b] border border-slate-300 dark:border-white/10 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-[#171a2e] focus:outline-none focus:ring-2 focus:ring-[var(--accent-strong)] focus:border-[var(--accent-strong)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Software Quality Assurance Opportunity"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-[#15182b] border border-slate-300 dark:border-white/10 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-[#171a2e] focus:outline-none focus:ring-2 focus:ring-[var(--accent-strong)] focus:border-[var(--accent-strong)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, project scope, or interview availability..."
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-[#15182b] border border-slate-300 dark:border-white/10 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-[#171a2e] focus:outline-none focus:ring-2 focus:ring-[var(--accent-strong)] focus:border-[var(--accent-strong)] resize-y"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                    {formError}
                  </p>
                )}

                {composedMailto && (
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    Email client launched. If it did not open automatically,{' '}
                    <a
                      href={composedMailto}
                      className="font-semibold text-[var(--accent)] underline"
                    >
                      click here to open your mail app
                    </a>
                    .
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[var(--accent-strong)] hover:bg-[var(--accent-hover)] rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-lg shadow-indigo-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#101220] cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Email Client</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right: Professional References */}
          <div className="lg:col-span-5">
            <div className="border border-slate-200 dark:border-white/[0.08] rounded-2xl p-6 bg-white dark:bg-[#101220]">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Professional References
              </h3>
              <div className="mt-4 divide-y divide-slate-100 dark:divide-white/[0.07]">
                {references.map((ref) => (
                  <div key={ref.email} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {ref.name}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      {ref.title} · {ref.organization}
                    </p>
                    <div className="mt-2 flex items-center gap-4">
                      <a
                        href={`mailto:${ref.email}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline"
                      >
                        <Mail className="w-3 h-3" aria-hidden="true" />
                        <span>{ref.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(ref.email, ref.email)}
                        className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                        aria-label={`Copy email for ${ref.name}`}
                      >
                        {copiedTarget === ref.email ? (
                          <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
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
          </div>
        </div>
      </div>
    </section>
  );
}
