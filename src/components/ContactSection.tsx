import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  FileDown,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Package,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { assetUrl } from '../utils/assets';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sentHint, setSentHint] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = `Hi Yemliha,\n\n${message.trim()}\n\nBest,\n${name.trim()} (${email.trim()})`;
    const url = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim() || 'Hello from yemlihaoner.github.io',
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
    setSentHint(true);
  };

  const inputStyle = {
    borderColor: 'var(--border-strong)',
    backgroundColor: 'var(--bg-soft)',
    color: 'var(--ink)',
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="card-surface flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <p
                className="font-mono-tech text-xs font-medium uppercase tracking-widest"
                style={{ color: 'var(--teal)' }}
              >
                05 // Contact
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
                Let’s build something resilient.
              </h2>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                Currently based in {PROFILE.location} and open to software engineering, IoT
                security, cloud, and distributed systems roles. Happy to chat about projects,
                open-source, or cycling routes too.
              </p>

              <div className="mt-6 space-y-3">
                <div
                  className="flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--bg-soft)',
                  }}
                >
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-w-0 items-center gap-2 text-sm font-medium"
                  >
                    <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--surface)',
                      color: copied ? 'var(--sage)' : 'var(--ink-muted)',
                    }}
                    aria-label="Copy email address"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div
                  className="inline-flex items-center gap-2 text-xs"
                  style={{ color: 'var(--ink-subtle)' }}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  Munich, Germany · Originally from Istanbul, Turkey
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'LinkedIn', href: PROFILE.socials.linkedin, Icon: Linkedin },
                  { label: 'GitHub', href: PROFILE.socials.github, Icon: Github },
                  { label: 'pub.dev', href: PROFILE.socials.pubdev, Icon: Package },
                  { label: 'NuGet', href: PROFILE.socials.nuget, Icon: Package },
                  { label: 'Instagram', href: PROFILE.socials.instagram, Icon: Instagram },
                ].map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors hover:opacity-85"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg-soft)',
                      color: 'var(--ink)',
                    }}
                  >
                    <Icon className="h-3.5 w-3.5" style={{ color: 'var(--teal)' }} />
                    {label}
                  </a>
                ))}
              </div>

              <a
                href={assetUrl(PROFILE.cvPath)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors hover:opacity-90"
                style={{
                  borderColor: 'var(--accent)',
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                <FileDown className="h-4 w-4" />
                Download Up-to-Date CV (PDF)
              </a>
            </div>
          </div>

          {/* Right: Static-friendly mailto composer */}
          <form
            onSubmit={handleSubmit}
            className="card-surface rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-lg font-semibold">Send a Note</h3>
            <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
              Zero-backend static form — opens your default email client pre-filled, with no
              tracking or third-party servers.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                  Your name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Müller"
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-amber-400/40"
                  style={inputStyle}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                  Email
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-amber-400/40"
                  style={inputStyle}
                />
              </label>
            </div>

            <label className="mt-4 block">
              <span className="mb-1.5 block text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                Subject
              </span>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Role, project, or collaboration"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-amber-400/40"
                style={inputStyle}
              />
            </label>

            <label className="mt-4 block">
              <span className="mb-1.5 block text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                Message
              </span>
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me a bit about what you're working on..."
                className="w-full resize-y rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-amber-400/40"
                style={inputStyle}
              />
            </label>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                <Send className="h-4 w-4" />
                Open in Email Client
              </button>
              {sentHint && (
                <span className="text-xs font-medium" style={{ color: 'var(--sage)' }}>
                  Your mail client should open — or copy {PROFILE.email} directly.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
