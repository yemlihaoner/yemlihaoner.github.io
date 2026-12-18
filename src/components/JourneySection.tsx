import { useState } from 'react';
import {
  Briefcase,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  MapPin,
} from 'lucide-react';
import {
  IMPACT_METRICS,
  SKILL_LINKS,
  TIMELINE_ENTRIES,
  type ExperienceCategory,
  type TimelineEntry,
} from '../data/portfolio';
import { ExperienceVisual } from './ExperienceVisual';
import { TimelineChart } from './TimelineChart';

const LINKABLE_SKILLS = new Set(SKILL_LINKS.map((s) => s.name.toLowerCase()));

interface JourneySectionProps {
  onSelectSkill: (skill: string) => void;
}

const FILTERS: { id: 'all' | ExperienceCategory; label: string }[] = [
  { id: 'all', label: `All (${TIMELINE_ENTRIES.length})` },
  {
    id: 'work',
    label: `Industry (${TIMELINE_ENTRIES.filter((e) => e.category === 'work').length})`,
  },
  {
    id: 'research',
    label: `Research (${TIMELINE_ENTRIES.filter((e) => e.category === 'research').length})`,
  },
  {
    id: 'education',
    label: `Education (${TIMELINE_ENTRIES.filter((e) => e.category === 'education').length})`,
  },
  {
    id: 'leadership',
    label: `Leadership (${TIMELINE_ENTRIES.filter((e) => e.category === 'leadership').length})`,
  },
];

function CategoryIcon({ category }: { category: ExperienceCategory }) {
  const cls = 'h-3.5 w-3.5';
  switch (category) {
    case 'work':
      return <Briefcase className={cls} />;
    case 'research':
      return <FlaskConical className={cls} />;
    case 'education':
      return <GraduationCap className={cls} />;
    case 'leadership':
      return <HeartHandshake className={cls} />;
  }
}

export function JourneySection({ onSelectSkill }: JourneySectionProps) {
  const [filter, setFilter] = useState<'all' | ExperienceCategory>('all');
  const [selectedId, setSelectedId] = useState<string | null>('bsh');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'tum-thesis': true,
    bsh: true,
    huawei: true,
    gmc: false,
  });

  const visibleEntries =
    filter === 'all'
      ? TIMELINE_ENTRIES
      : TIMELINE_ENTRIES.filter((entry) => entry.category === filter);

  const handleSelectFromChart = (id: string) => {
    setSelectedId(id);
    setFilter('all');
    setExpandedIds((prev) => ({ ...prev, [id]: true }));
    requestAnimationFrame(() => {
      const el = document.getElementById(`entry-${id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    setSelectedId(id);
  };

  const toneColor = (tone: 'accent' | 'teal' | 'sage' | 'plum') => {
    if (tone === 'accent') return 'var(--accent)';
    if (tone === 'teal') return 'var(--teal)';
    if (tone === 'plum') return 'var(--plum)';
    return 'var(--sage)';
  };

  const toneSoft = (tone: 'accent' | 'teal' | 'sage' | 'plum') => {
    if (tone === 'accent') return 'var(--accent-soft)';
    if (tone === 'teal') return 'var(--teal-soft)';
    if (tone === 'plum') return 'var(--plum-soft)';
    return 'var(--sage-soft)';
  };

  return (
    <section id="journey" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="font-mono-tech text-xs font-medium uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              01 // Experience & Education
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Journey & Measurable Impact
            </h2>
          </div>
          <p className="max-w-md text-sm" style={{ color: 'var(--ink-muted)' }}>
            From early internships in Istanbul to enterprise SDKs, IoT security automation at BSH,
            and graduate research in Munich.
          </p>
        </div>

        {/* Interactive SVG Gantt Timeline */}
        <TimelineChart selectedId={selectedId} onSelect={handleSelectFromChart} />

        {/* Quantified impact visualization strip */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {IMPACT_METRICS.map((metric) => {
            const radius = 16;
            const circ = 2 * Math.PI * radius;
            const offset = circ - (metric.numeric / 100) * circ;
            const isLinked = selectedId === metric.entryId;
            return (
              <button
                key={metric.id}
                type="button"
                onClick={() => handleSelectFromChart(metric.entryId)}
                className="card-surface card-surface-hover cursor-pointer rounded-2xl p-3.5 text-left"
                style={{
                  borderColor: isLinked ? toneColor(metric.tone) : undefined,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-display text-xl font-bold"
                    style={{ color: toneColor(metric.tone) }}
                  >
                    {metric.value}
                  </span>
                  <svg className="h-9 w-9 -rotate-90" viewBox="0 0 40 40" aria-hidden="true">
                    <circle
                      cx="20"
                      cy="20"
                      r={radius}
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity={0.1}
                      strokeWidth="3.5"
                    />
                    <circle
                      cx="20"
                      cy="20"
                      r={radius}
                      fill="none"
                      stroke={toneColor(metric.tone)}
                      strokeWidth="3.5"
                      strokeDasharray={circ}
                      strokeDashoffset={offset}
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <p className="mt-2 text-xs font-semibold leading-snug">{metric.label}</p>
                <p
                  className="mt-0.5 text-[11px] leading-tight"
                  style={{ color: 'var(--ink-subtle)' }}
                >
                  {metric.context}
                </p>
              </button>
            );
          })}
        </div>

        {/* Category Filter */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className="cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
                  color: active ? 'var(--accent)' : 'var(--ink-muted)',
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Experience & Education Cards */}
        <div className="mt-5 grid gap-4">
          {visibleEntries.map((entry: TimelineEntry) => {
            const isExpanded = !!expandedIds[entry.id];
            const isSelected = selectedId === entry.id;
            const tone: 'accent' | 'teal' | 'sage' | 'plum' =
              entry.category === 'leadership'
                ? 'plum'
                : entry.category === 'education'
                  ? 'sage'
                  : entry.city === 'Munich'
                    ? 'accent'
                    : 'teal';

            return (
              <article
                key={entry.id}
                id={`entry-${entry.id}`}
                className="card-surface overflow-hidden rounded-2xl transition-colors"
                style={{
                  borderColor: isSelected ? toneColor(tone) : undefined,
                }}
              >
                <div className="grid gap-0 md:grid-cols-12">
                  <div className="md:col-span-3">
                    <ExperienceVisual kind={entry.visual} city={entry.city} tone={tone} />
                  </div>

                  <div className="p-5 md:col-span-9">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                            style={{
                              backgroundColor: toneSoft(tone),
                              color: toneColor(tone),
                            }}
                          >
                            <CategoryIcon category={entry.category} />
                            {entry.category.charAt(0).toUpperCase() + entry.category.slice(1)}
                          </span>
                          {entry.metricBadge && (
                            <span
                              className="rounded-full border px-2.5 py-0.5 font-mono-tech text-[11px]"
                              style={{
                                borderColor: 'var(--border-strong)',
                                color: 'var(--ink-muted)',
                              }}
                            >
                              {entry.metricBadge}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-2 font-display text-lg font-bold sm:text-xl">
                          {entry.orgUrl ? (
                            <a
                              href={entry.orgUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 transition-colors hover:opacity-80"
                            >
                              {entry.organization}
                              <ExternalLink
                                className="h-3.5 w-3.5"
                                style={{ color: 'var(--ink-subtle)' }}
                              />
                            </a>
                          ) : (
                            entry.organization
                          )}
                        </h3>
                        <p className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
                          {entry.role}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-1 text-right">
                        <span
                          className="font-mono-tech text-xs font-medium"
                          style={{ color: 'var(--ink)' }}
                        >
                          {entry.periodLabel}
                        </span>
                        <span
                          className="inline-flex items-center gap-1 text-xs"
                          style={{ color: 'var(--ink-subtle)' }}
                        >
                          <MapPin className="h-3 w-3" />
                          {entry.location}
                        </span>
                      </div>
                    </div>

                    <p
                      className="mt-3 text-sm leading-relaxed"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {entry.summary}
                    </p>

                    {isExpanded && (
                      <ul className="mt-3 space-y-1.5 text-sm" style={{ color: 'var(--ink-muted)' }}>
                        {entry.highlights.map((bullet) => (
                          <li key={bullet} className="flex gap-2.5 leading-relaxed">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: toneColor(tone) }}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {entry.tech.map((skill) =>
                          LINKABLE_SKILLS.has(skill.toLowerCase()) ? (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => onSelectSkill(skill)}
                              title={`Inspect ${skill} in Skills map`}
                              className="cursor-pointer rounded-md border px-2 py-0.5 font-mono-tech text-[11px] transition-colors hover:opacity-85"
                              style={{
                                borderColor: 'var(--border)',
                                backgroundColor: 'var(--bg-soft)',
                                color: 'var(--ink-muted)',
                              }}
                            >
                              {skill}
                            </button>
                          ) : (
                            <span
                              key={skill}
                              className="rounded-md border px-2 py-0.5 font-mono-tech text-[11px]"
                              style={{
                                borderColor: 'var(--border)',
                                backgroundColor: 'var(--bg-soft)',
                                color: 'var(--ink-subtle)',
                              }}
                            >
                              {skill}
                            </span>
                          ),
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {entry.links.map((link) => (
                          <a
                            key={link.url + link.label}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors hover:opacity-85"
                            style={{
                              borderColor: 'var(--border-strong)',
                              color: 'var(--teal)',
                            }}
                          >
                            {link.label}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ))}

                        <button
                          type="button"
                          onClick={() => toggleExpand(entry.id)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium"
                          style={{ color: 'var(--ink-muted)' }}
                          aria-expanded={isExpanded}
                        >
                          {isExpanded ? (
                            <>
                              Less <ChevronUp className="h-3.5 w-3.5" />
                            </>
                          ) : (
                            <>
                              Details <ChevronDown className="h-3.5 w-3.5" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
