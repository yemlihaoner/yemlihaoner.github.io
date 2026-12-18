import { Compass, Globe, Sparkles } from 'lucide-react';
import { LANGUAGES, PROFILE, SKILL_GROUPS, SKILL_LINKS } from '../data/portfolio';

interface SkillsSectionProps {
  selectedSkill: string;
  onSelectSkill: (skill: string) => void;
}

function RadarChart() {
  const size = 280;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 92;
  const count = SKILL_GROUPS.length;

  const angleFor = (i: number) => (Math.PI * 2 * i) / count - Math.PI / 2;
  const point = (i: number, ratio: number) => {
    const a = angleFor(i);
    return {
      x: cx + Math.cos(a) * maxR * ratio,
      y: cy + Math.sin(a) * maxR * ratio,
    };
  };

  const rings = [0.25, 0.5, 0.75, 1];
  const dataPoints = SKILL_GROUPS.map((g, i) => point(i, g.score / 100));
  const polygon = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="mx-auto h-auto w-full max-w-[290px]"
      role="img"
      aria-label="Six-axis radar chart of engineering domain strengths"
    >
      {/* Concentric web polygons */}
      {rings.map((r) => {
        const pts = SKILL_GROUPS.map((_, i) => point(i, r))
          .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
          .join(' ');
        return (
          <polygon
            key={r}
            points={pts}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.1}
            strokeWidth="1"
          />
        );
      })}

      {/* Axes */}
      {SKILL_GROUPS.map((g, i) => {
        const end = point(i, 1);
        const labelPos = point(i, 1.24);
        const anchor =
          Math.abs(labelPos.x - cx) < 10 ? 'middle' : labelPos.x > cx ? 'start' : 'end';
        return (
          <g key={g.id}>
            <line
              x1={cx}
              y1={cy}
              x2={end.x}
              y2={end.y}
              stroke="currentColor"
              strokeOpacity={0.12}
            />
            <text
              x={labelPos.x}
              y={labelPos.y + 3}
              textAnchor={anchor}
              fontSize="10"
              fontWeight="600"
              fill="var(--ink-muted)"
            >
              {g.shortTitle}
            </text>
          </g>
        );
      })}

      {/* Data polygon */}
      <polygon
        points={polygon}
        fill="#e59a3c"
        fillOpacity="0.2"
        stroke="#e59a3c"
        strokeWidth="2"
      />

      {/* Vertices */}
      {dataPoints.map((p, i) => (
        <circle
          key={SKILL_GROUPS[i].id}
          cx={p.x}
          cy={p.y}
          r="4"
          fill="#45a7a8"
          stroke="var(--surface)"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}

export function SkillsSection({ selectedSkill, onSelectSkill }: SkillsSectionProps) {
  const activeLink =
    SKILL_LINKS.find((s) => s.name.toLowerCase() === selectedSkill.toLowerCase()) ??
    SKILL_LINKS[0];

  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="font-mono-tech text-xs font-medium uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              03 // Stack & Ecosystem
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Skills, Domains & Languages
            </h2>
          </div>
          <p className="max-w-md text-sm" style={{ color: 'var(--ink-muted)' }}>
            Select any technology to see which organizations and projects it powered.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Radar chart */}
          <div className="card-surface flex flex-col justify-between rounded-3xl p-5 lg:col-span-4">
            <div>
              <h3 className="font-display text-base font-semibold">Domain Profile</h3>
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                Balanced across security, mobile, cloud, and systems.
              </p>
            </div>
            <div className="my-2">
              <RadarChart />
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-[11px] font-mono-tech">
              {SKILL_GROUPS.map((g) => (
                <div
                  key={g.id}
                  className="flex items-center justify-between rounded-lg px-2 py-1"
                  style={{ backgroundColor: 'var(--bg-soft)' }}
                >
                  <span style={{ color: 'var(--ink-muted)' }}>{g.shortTitle}</span>
                  <span style={{ color: 'var(--accent)' }}>{g.score}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Skill-to-Experience Explorer */}
          <div className="card-surface flex flex-col rounded-3xl p-5 sm:p-6 lg:col-span-8">
            <div className="space-y-4">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id}>
                  <h3
                    className="mb-2 font-mono-tech text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--ink-subtle)' }}
                  >
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => {
                      const isSelected =
                        activeLink.name.toLowerCase() === skill.toLowerCase();
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => onSelectSkill(skill)}
                          className="cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-all"
                          style={{
                            borderColor: isSelected ? 'var(--accent)' : 'var(--border)',
                            backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-soft)',
                            color: isSelected ? 'var(--accent)' : 'var(--ink)',
                          }}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Active skill connection readout */}
            <div
              className="mt-6 rounded-2xl border p-4"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-soft)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="rounded-md px-2.5 py-0.5 font-mono-tech text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    {activeLink.name}
                  </span>
                  <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    Connected experience & work
                  </span>
                </div>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <p
                    className="font-mono-tech text-[10px] uppercase tracking-wider"
                    style={{ color: 'var(--ink-subtle)' }}
                  >
                    Organizations
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {activeLink.orgs.map((org) => (
                      <span
                        key={org}
                        className="rounded-md px-2 py-0.5 text-xs font-medium"
                        style={{
                          backgroundColor: 'var(--teal-soft)',
                          color: 'var(--teal)',
                        }}
                      >
                        {org}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p
                    className="font-mono-tech text-[10px] uppercase tracking-wider"
                    style={{ color: 'var(--ink-subtle)' }}
                  >
                    Projects
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {activeLink.projects.map((p) => (
                      <li key={p}>• {p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Languages & Interests row */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          <div className="card-surface rounded-2xl p-5">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4" style={{ color: 'var(--teal)' }} />
              <h3 className="font-display text-sm font-semibold">Languages</h3>
            </div>
            <div className="mt-4 space-y-3">
              {LANGUAGES.map((lang) => (
                <div key={lang.name}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">{lang.name}</span>
                    <span className="font-mono-tech" style={{ color: 'var(--ink-subtle)' }}>
                      {lang.level}
                    </span>
                  </div>
                  <div className="mt-1.5 grid grid-cols-5 gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="h-1.5 rounded-full"
                        style={{
                          backgroundColor:
                            i < lang.segments ? 'var(--teal)' : 'var(--border-strong)',
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-surface rounded-2xl p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              <h3 className="font-display text-sm font-semibold">Tech Interests</h3>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {PROFILE.techInterests.map((item) => (
                <span
                  key={item}
                  className="rounded-xl border px-3 py-1.5 text-xs font-medium"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--bg-soft)',
                    color: 'var(--ink)',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="card-surface rounded-2xl p-5">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4" style={{ color: 'var(--sage)' }} />
              <h3 className="font-display text-sm font-semibold">Beyond the Terminal</h3>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {PROFILE.personalInterests.map((item) => (
                <span
                  key={item}
                  className="rounded-xl border px-3 py-1.5 text-xs font-medium"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--bg-soft)',
                    color: 'var(--ink-muted)',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
