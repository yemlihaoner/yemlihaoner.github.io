import { useMemo, useState } from 'react';
import { TIMELINE_ENTRIES, type TimelineEntry } from '../data/portfolio';

interface TimelineChartProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const MIN_YEAR = 2016;
const MAX_YEAR = 2026.5;
const TOTAL_SPAN = MAX_YEAR - MIN_YEAR;

function toDecimalYear(ym: string): number {
  const [y, m] = ym.split('-').map(Number);
  return y + (m - 1) / 12;
}

function durationMonths(start: string, end: string): number {
  const [sy, sm] = start.split('-').map(Number);
  const [ey, em] = end.split('-').map(Number);
  return Math.max(1, (ey - sy) * 12 + (em - sm) + 1);
}

function formatDuration(months: number): string {
  const yrs = Math.floor(months / 12);
  const rem = months % 12;
  if (yrs === 0) return `${rem} mo`;
  if (rem === 0) return `${yrs} yr${yrs > 1 ? 's' : ''}`;
  return `${yrs}y ${rem}m`;
}

// Place entries into dedicated swimlanes so overlapping work and theses stay crisp
function layoutRow(entry: TimelineEntry): number {
  if (entry.category === 'research') return 0;
  if (entry.lane === 'industry') return 1;
  if (entry.lane === 'education') return 2;
  return 3;
}

const ROW_LABELS = [
  { row: 0, label: 'Research' },
  { row: 1, label: 'Industry' },
  { row: 2, label: 'Education' },
  { row: 3, label: 'Leadership' },
];

export function TimelineChart({ selectedId, onSelect }: TimelineChartProps) {
  const [hovered, setHovered] = useState<TimelineEntry | null>(null);

  const width = 920;
  const height = 242;
  const padLeft = 104;
  const padRight = 24;
  const padTop = 34;
  const rowHeight = 46;
  const barH = 22;
  const barOffsetY = 14;
  const plotW = width - padLeft - padRight;

  const xOf = (decYear: number) => padLeft + ((decYear - MIN_YEAR) / TOTAL_SPAN) * plotW;

  const years = useMemo(() => {
    const arr: number[] = [];
    for (let y = 2016; y <= 2026; y++) arr.push(y);
    return arr;
  }, []);

  const relocationX = xOf(toDecimalYear('2023-10'));
  const activeEntry = hovered ?? TIMELINE_ENTRIES.find((e) => e.id === selectedId) ?? null;

  const colorFor = (entry: TimelineEntry) => {
    if (entry.category === 'research' || entry.category === 'work') {
      return entry.city === 'Munich' ? '#e59a3c' : '#45a7a8';
    }
    if (entry.category === 'education') return '#7ea87b';
    return '#b58ecc';
  };

  return (
    <div className="card-surface overflow-hidden rounded-3xl p-4 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-semibold">
            2016 – 2026 Career & Academic Gantt
          </h3>
          <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            Hover or click any bar to inspect the role and jump to its details.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono-tech">
          <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
            <span className="h-2.5 w-2.5 rounded-sm bg-[#e59a3c]" />
            Munich (Work/Thesis)
          </span>
          <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
            <span className="h-2.5 w-2.5 rounded-sm bg-[#45a7a8]" />
            Istanbul (Work/Thesis)
          </span>
          <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
            <span className="h-2.5 w-2.5 rounded-sm bg-[#7ea87b]" />
            Education
          </span>
          <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
            <span className="h-2.5 w-2.5 rounded-sm bg-[#b58ecc]" />
            STEM Volunteer
          </span>
        </div>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full min-w-[680px] select-none"
          role="img"
          aria-label="Interactive career timeline from 2016 to 2026"
        >
          {/* Vertical year grid lines */}
          {years.map((year) => {
            const x = xOf(year);
            return (
              <g key={year}>
                <line
                  x1={x}
                  y1={padTop - 8}
                  x2={x}
                  y2={height - 20}
                  stroke="currentColor"
                  strokeOpacity={0.09}
                  strokeDasharray="3 4"
                />
                <text
                  x={x}
                  y={height - 4}
                  textAnchor="middle"
                  fontSize="10.5"
                  className="font-mono-tech"
                  fill="var(--ink-subtle)"
                >
                  {year}
                </text>
              </g>
            );
          })}

          {/* Horizontal swimlane labels & dividers */}
          {ROW_LABELS.map(({ row, label }) => {
            const y = padTop + row * rowHeight;
            return (
              <g key={label}>
                <line
                  x1={padLeft}
                  y1={y + rowHeight - 2}
                  x2={width - padRight}
                  y2={y + rowHeight - 2}
                  stroke="currentColor"
                  strokeOpacity={0.05}
                />
                <text
                  x={padLeft - 14}
                  y={y + barOffsetY + barH / 2 + 4}
                  textAnchor="end"
                  fontSize="11"
                  className="font-mono-tech"
                  fill="var(--ink-muted)"
                >
                  {label}
                </text>
              </g>
            );
          })}

          {/* Istanbul -> Munich relocation marker */}
          <g>
            <line
              x1={relocationX}
              y1={padTop - 16}
              x2={relocationX}
              y2={height - 20}
              stroke="#e59a3c"
              strokeWidth="1.2"
              strokeDasharray="4 3"
              strokeOpacity={0.65}
            />
            <rect
              x={relocationX - 42}
              y={4}
              width={84}
              height={16}
              rx={8}
              fill="var(--accent-soft)"
              stroke="#e59a3c"
              strokeOpacity={0.45}
            />
            <text
              x={relocationX}
              y={15}
              textAnchor="middle"
              fontSize="9"
              className="font-mono-tech"
              fill="var(--accent)"
              fontWeight={600}
            >
              IST → MUC
            </text>
          </g>

          {/* Timeline bars */}
          {(() => {
            // Precompute visual ranges so adjacent/touching roles (e.g. Poi Labs -> Siemens)
            // stay cleanly separated instead of overlapping on their shared boundary month.
            const laidOut = TIMELINE_ENTRIES.map((entry) => {
              const row = layoutRow(entry);
              const x1 = xOf(toDecimalYear(entry.start));
              const hasTouchingNext = TIMELINE_ENTRIES.some(
                (other) =>
                  other.id !== entry.id &&
                  layoutRow(other) === row &&
                  other.start === entry.end,
              );
              const rawX2 = hasTouchingNext
                ? xOf(toDecimalYear(entry.end)) - 2
                : xOf(toDecimalYear(entry.end) + 1 / 12);
              const barW = Math.max(12, rawX2 - x1);
              return { entry, row, x1, x2: x1 + barW, barW };
            });

            return laidOut.map(({ entry, row, x1, barW }) => {
              const y = padTop + row * rowHeight + barOffsetY;
              const fill = colorFor(entry);
              const isSelected = selectedId === entry.id;
              const isHovered = hovered?.id === entry.id;
              const isActive = isSelected || isHovered;
              const showLabelInside = barW >= 54;

              // For short internships/roles, render a clickable external callout pill
              // either inline to the left (when open) or directly above with a leader stem.
              const pillW = Math.max(48, entry.shortOrg.length * 5.8 + 14);
              const pillGap = 7;
              const leftSpaceClear =
                x1 - pillGap - pillW > padLeft + 6 &&
                !laidOut.some(
                  (other) =>
                    other.entry.id !== entry.id &&
                    other.row === row &&
                    other.x2 > x1 - pillGap - pillW - 6 &&
                    other.x1 < x1,
                );
              const midX = x1 + barW / 2;

              return (
                <g
                  key={entry.id}
                  onClick={() => onSelect(entry.id)}
                  onMouseEnter={() => setHovered(entry)}
                  onMouseLeave={() => setHovered(null)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`${entry.organization}: ${entry.role} (${entry.periodLabel})`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelect(entry.id);
                    }
                  }}
                >
                  {/* Generous invisible hit area for narrow bars */}
                  {!showLabelInside && (
                    <rect
                      x={Math.min(x1 - 4, midX - 12)}
                      y={y - 4}
                      width={Math.max(barW + 8, 24)}
                      height={barH + 8}
                      fill="transparent"
                    />
                  )}

                  <rect
                    x={x1}
                    y={y}
                    width={barW}
                    height={barH}
                    rx={barW < 18 ? 4 : 6}
                    fill={fill}
                    fillOpacity={isActive ? 0.98 : 0.76}
                    stroke={isSelected ? 'var(--ink)' : fill}
                    strokeWidth={isSelected ? 1.8 : 0.9}
                    style={{ transition: 'fill-opacity 150ms ease, stroke-width 150ms ease' }}
                  />

                  {showLabelInside ? (
                    <text
                      x={midX}
                      y={y + 14.5}
                      textAnchor="middle"
                      fontSize={barW < 76 ? '8.8' : '10'}
                      fontWeight={600}
                      fill="#0e1114"
                      className="pointer-events-none"
                    >
                      {entry.shortOrg}
                    </text>
                  ) : leftSpaceClear ? (
                    <g>
                      <line
                        x1={x1 - pillGap}
                        y1={y + barH / 2}
                        x2={x1 - 1}
                        y2={y + barH / 2}
                        stroke={fill}
                        strokeWidth={isActive ? 1.5 : 1}
                        strokeOpacity={isActive ? 1 : 0.65}
                      />
                      <rect
                        x={x1 - pillGap - pillW}
                        y={y + 2}
                        width={pillW}
                        height={18}
                        rx={5}
                        fill="var(--surface)"
                        stroke={isActive ? fill : 'var(--border-strong)'}
                        strokeWidth={isActive ? 1.4 : 0.9}
                      />
                      <text
                        x={x1 - pillGap - pillW / 2}
                        y={y + 14}
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight={600}
                        className="font-mono-tech"
                        fill={isActive ? fill : 'var(--ink)'}
                      >
                        {entry.shortOrg}
                      </text>
                    </g>
                  ) : (
                    <g>
                      <line
                        x1={midX}
                        y1={y - 6}
                        x2={midX}
                        y2={y - 1}
                        stroke={fill}
                        strokeWidth={isActive ? 1.5 : 1}
                        strokeOpacity={isActive ? 1 : 0.7}
                      />
                      <rect
                        x={midX - pillW / 2}
                        y={y - 22}
                        width={pillW}
                        height={16}
                        rx={4.5}
                        fill="var(--surface)"
                        stroke={isActive ? fill : 'var(--border-strong)'}
                        strokeWidth={isActive ? 1.4 : 0.9}
                      />
                      <text
                        x={midX}
                        y={y - 11}
                        textAnchor="middle"
                        fontSize="8.8"
                        fontWeight={600}
                        className="font-mono-tech"
                        fill={isActive ? fill : 'var(--ink)'}
                      >
                        {entry.shortOrg}
                      </text>
                    </g>
                  )}
                </g>
              );
            });
          })()}
        </svg>
      </div>

      {/* Live readout strip */}
      <div
        className="mt-3 flex min-h-[40px] flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-xs"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--bg-soft)',
        }}
      >
        {activeEntry ? (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: colorFor(activeEntry) }}
              />
              <span className="font-semibold">{activeEntry.organization}</span>
              <span style={{ color: 'var(--ink-subtle)' }}>—</span>
              <span style={{ color: 'var(--ink-muted)' }}>{activeEntry.role}</span>
            </div>
            <div
              className="flex items-center gap-2.5 font-mono-tech text-[11px]"
              style={{ color: 'var(--ink-muted)' }}
            >
              <span>{activeEntry.periodLabel}</span>
              <span
                className="rounded-md px-1.5 py-0.5"
                style={{ backgroundColor: 'var(--surface)', color: 'var(--accent)' }}
              >
                {formatDuration(durationMonths(activeEntry.start, activeEntry.end))}
              </span>
              <span>{activeEntry.city}</span>
            </div>
          </>
        ) : (
          <span style={{ color: 'var(--ink-subtle)' }}>
            Select a timeline segment (including short internships at Poi Labs & Siemens in 2019) to inspect it.
          </span>
        )}
      </div>
    </div>
  );
}
