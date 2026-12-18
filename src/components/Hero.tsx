import {
  ArrowDownRight,
  Cpu,
  FileDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Package,
  ShieldCheck,
  Smartphone,
  Cloud,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { assetUrl } from '../utils/assets';

const FOCUS_ICONS = [ShieldCheck, Smartphone, Cloud, Cpu];

export function Hero() {
  return (
    <section id="about" className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24">
      {/* Full-bleed atmospheric backdrop using Yemliha's dusk-horizon photo */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <img
          src={assetUrl('photos/dusk-horizon.webp')}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-[50%_62%] opacity-25 dark:opacity-30"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, var(--bg) 0%, transparent 18%, transparent 52%, var(--bg) 94%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 75% 25%, rgba(229, 154, 60, 0.14), transparent 65%), radial-gradient(ellipse 60% 50% at 15% 40%, rgba(69, 167, 168, 0.12), transparent 60%)',
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Intro */}
          <div className="lg:col-span-7">
            <div
              className="mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium font-mono-tech"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink-muted)',
              }}
            >
              <span
                className="h-2 w-2 rounded-full animate-pulse-dot"
                style={{ backgroundColor: 'var(--sage)' }}
              />
              <span style={{ color: 'var(--ink)' }}>{PROFILE.status}</span>
              <span style={{ color: 'var(--ink-subtle)' }}>·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                {PROFILE.location}
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {PROFILE.fullName.split(' ').slice(0, 2).join(' ')}{' '}
              <span style={{ color: 'var(--accent)' }}>
                {PROFILE.fullName.split(' ').slice(2).join(' ')}
              </span>
            </h1>

            <p
              className="mt-4 font-display text-lg font-medium sm:text-xl"
              style={{ color: 'var(--ink)' }}
            >
              {PROFILE.headline}
            </p>

            <p
              className="mt-4 max-w-2xl text-base leading-relaxed sm:text-[17px]"
              style={{ color: 'var(--ink-muted)' }}
            >
              {PROFILE.subheadline} Over six years across{' '}
              <a
                href="https://www.bsh-group.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-dotted underline-offset-4 transition-colors hover:opacity-80"
                style={{ color: 'var(--ink)' }}
              >
                BSH Hausgeräte
              </a>
              ,{' '}
              <a
                href="https://developer.huawei.com/consumer/en/hms"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-dotted underline-offset-4 transition-colors hover:opacity-80"
                style={{ color: 'var(--ink)' }}
              >
                Huawei
              </a>
              , GMC Teknoloji, and{' '}
              <a
                href="https://www.tum.de/en/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-dotted underline-offset-4 transition-colors hover:opacity-80"
                style={{ color: 'var(--ink)' }}
              >
                TUM
              </a>
              — bridging Istanbul and Munich.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                Explore Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#journey"
                className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              >
                Interactive Timeline
              </a>

              <a
                href={assetUrl(PROFILE.cvPath)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'transparent',
                  color: 'var(--ink-muted)',
                }}
              >
                <FileDown className="h-4 w-4" />
                CV PDF
              </a>
            </div>

            {/* Social quick links */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {[
                { label: 'GitHub', href: PROFILE.socials.github, Icon: Github },
                { label: 'LinkedIn', href: PROFILE.socials.linkedin, Icon: Linkedin },
                { label: 'pub.dev', href: PROFILE.socials.pubdev, Icon: Package },
                { label: 'NuGet', href: PROFILE.socials.nuget, Icon: Package },
                { label: 'Email', href: `mailto:${PROFILE.email}`, Icon: Mail },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors hover:opacity-90"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface)',
                    color: 'var(--ink-muted)',
                  }}
                >
                  <Icon className="h-3.5 w-3.5" style={{ color: 'var(--teal)' }} />
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Right column: Framed portrait + stats */}
          <div className="lg:col-span-5">
            <div className="card-surface mx-auto max-w-sm overflow-hidden rounded-3xl p-3">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={assetUrl('photos/portrait.webp')}
                  alt="Portrait of Ahmet Yemliha Öner in golden-hour sunlight"
                  className="aspect-[4/4.2] w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 flex items-end justify-between text-white">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-widest text-amber-300/90">
                      IST → MUC
                    </p>
                    <p className="font-display text-sm font-semibold">48.1351° N, 11.5820° E</p>
                  </div>
                  <span className="rounded-md bg-black/50 px-2 py-0.5 font-mono-tech text-[10px] backdrop-blur-sm">
                    FRAME 00
                  </span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {PROFILE.heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border px-3 py-2.5"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--bg-soft)',
                    }}
                  >
                    <div
                      className="font-display text-xl font-bold tracking-tight"
                      style={{ color: 'var(--accent)' }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Four core focus areas */}
        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.focusAreas.map((area, idx) => {
            const Icon = FOCUS_ICONS[idx];
            return (
              <div
                key={area.title}
                className="card-surface card-surface-hover rounded-2xl p-4"
              >
                <div
                  className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: idx % 2 === 0 ? 'var(--accent-soft)' : 'var(--teal-soft)',
                    color: idx % 2 === 0 ? 'var(--accent)' : 'var(--teal)',
                  }}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <h2 className="font-display text-sm font-semibold">{area.title}</h2>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {area.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
