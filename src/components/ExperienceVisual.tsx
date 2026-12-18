import type { ExperienceVisualKind } from '../data/portfolio';

interface ExperienceVisualProps {
  kind: ExperienceVisualKind;
  city: 'Munich' | 'Istanbul';
  tone: 'accent' | 'teal' | 'sage' | 'plum';
}

const META: Record<ExperienceVisualKind, { tag: string; code: string }> = {
  leo: { tag: 'M.SC. THESIS', code: 'LEO // GCR' },
  pki: { tag: 'IOT SECURITY', code: 'PKI // X.509' },
  sdk: { tag: 'SDK ECOSYSTEM', code: '20+ PACKAGES' },
  apps: { tag: 'MOBILE & CLOUD', code: 'APP // API' },
  siemens: { tag: 'DESKTOP TOOL', code: '.NET // TFS' },
  warehouse: { tag: 'R&D · ANDROID', code: 'OPT // KOTLIN' },
  ulp: { tag: 'B.SC. THESIS', code: 'ULP // JAVA' },
  tum: { tag: 'INFORMATICS', code: 'M.SC. ’26' },
  itu: { tag: 'COMPUTER ENG.', code: 'B.SC. ’21' },
  stem: { tag: 'VOLUNTEER', code: 'FLL // WRO' },
};

const TONE_HEX = {
  accent: '#e59a3c',
  teal: '#45a7a8',
  sage: '#7ea87b',
  plum: '#b58ecc',
};

function Motif({ kind, color }: { kind: ExperienceVisualKind; color: string }) {
  switch (kind) {
    case 'leo':
      return (
        <svg viewBox="0 0 180 110" className="h-24 w-40" aria-hidden="true">
          <ellipse cx="90" cy="128" rx="108" ry="52" fill={color} fillOpacity="0.1" stroke={color} strokeOpacity="0.4" />
          <ellipse cx="90" cy="128" rx="126" ry="76" fill="none" stroke={color} strokeOpacity="0.22" strokeDasharray="3 4" />
          <path d="M 28 84 L 54 44 L 90 32 L 126 44 L 152 84" fill="none" stroke={color} strokeWidth="1.6" strokeDasharray="4 4" className="animate-dash-flow" />
          {[
            [54, 44],
            [90, 32],
            [126, 44],
          ].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 8} y={y - 2.5} width="4.5" height="5" rx="0.8" fill={color} fillOpacity="0.45" />
              <rect x={x - 2.5} y={y - 2.5} width="5" height="5" rx="1" fill={color} />
              <rect x={x + 3.5} y={y - 2.5} width="4.5" height="5" rx="0.8" fill={color} fillOpacity="0.45" />
            </g>
          ))}
          <circle cx="28" cy="84" r="3" fill={color} />
          <circle cx="90" cy="76" r="2.5" fill={color} fillOpacity="0.7" />
          <circle cx="152" cy="84" r="3" fill={color} />
        </svg>
      );

    case 'pki':
      return (
        <svg viewBox="0 0 180 110" className="h-24 w-40" aria-hidden="true">
          <path
            d="M 90 16 L 126 30 V 58 C 126 78 110 92 90 98 C 70 92 54 78 54 58 V 30 Z"
            fill={color}
            fillOpacity="0.1"
            stroke={color}
            strokeOpacity="0.65"
            strokeWidth="1.6"
          />
          <rect x="78" y="52" width="24" height="18" rx="3.5" fill="var(--bg)" stroke={color} strokeWidth="1.5" />
          <path d="M 83 52 V 46 A 7 7 0 0 1 97 46 V 52" fill="none" stroke={color} strokeWidth="1.5" />
          <circle cx="90" cy="60.5" r="2" fill={color} />
          <circle cx="34" cy="36" r="3.5" fill={color} fillOpacity="0.45" />
          <circle cx="146" cy="36" r="3.5" fill={color} fillOpacity="0.45" />
          <circle cx="34" cy="74" r="3.5" fill={color} fillOpacity="0.45" />
          <circle cx="146" cy="74" r="3.5" fill={color} fillOpacity="0.45" />
          <line x1="38" y1="36" x2="54" y2="42" stroke={color} strokeOpacity="0.3" strokeDasharray="2 2" />
          <line x1="142" y1="36" x2="126" y2="42" stroke={color} strokeOpacity="0.3" strokeDasharray="2 2" />
        </svg>
      );

    case 'sdk':
      return (
        <svg viewBox="0 0 180 110" className="h-24 w-40" aria-hidden="true">
          <rect x="64" y="37" width="52" height="36" rx="8" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.6" />
          <text x="90" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill={color}>
            HMS
          </text>
          {[
            [20, 20, 'PUB'],
            [20, 68, 'DART'],
            [130, 20, 'NUG'],
            [130, 68, 'C#'],
          ].map(([x, y, label]) => (
            <g key={String(label)}>
              <rect x={Number(x)} y={Number(y)} width="30" height="22" rx="5" fill="var(--bg)" stroke={color} strokeOpacity="0.45" />
              <text
                x={Number(x) + 15}
                y={Number(y) + 14}
                textAnchor="middle"
                fontSize="7"
                className="font-mono-tech"
                fill="var(--ink-muted)"
              >
                {label}
              </text>
              <line
                x1={Number(x) < 90 ? Number(x) + 30 : Number(x)}
                y1={Number(y) + 11}
                x2={Number(x) < 90 ? 64 : 116}
                y2="55"
                stroke={color}
                strokeOpacity="0.35"
              />
            </g>
          ))}
        </svg>
      );

    case 'apps':
      return (
        <svg viewBox="0 0 180 110" className="h-24 w-40" aria-hidden="true">
          <rect x="34" y="20" width="38" height="68" rx="8" fill="var(--bg)" stroke={color} strokeOpacity="0.65" strokeWidth="1.4" />
          <rect x="46" y="26" width="14" height="2.2" rx="1" fill={color} fillOpacity="0.5" />
          <rect x="40" y="34" width="26" height="16" rx="3" fill={color} fillOpacity="0.16" />
          <rect x="40" y="55" width="26" height="6" rx="2" fill={color} fillOpacity="0.28" />
          <rect x="40" y="65" width="18" height="6" rx="2" fill={color} fillOpacity="0.18" />

          <path d="M 76 48 H 106" stroke={color} strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M 76 62 H 106" stroke={color} strokeWidth="1.5" strokeDasharray="3 3" />

          <rect x="110" y="28" width="40" height="22" rx="6" fill={color} fillOpacity="0.14" stroke={color} strokeOpacity="0.6" />
          <text x="130" y="42" textAnchor="middle" fontSize="7" className="font-mono-tech" fill={color}>AZURE</text>
          <rect x="110" y="58" width="40" height="22" rx="6" fill={color} fillOpacity="0.14" stroke={color} strokeOpacity="0.6" />
          <text x="130" y="72" textAnchor="middle" fontSize="7" className="font-mono-tech" fill={color}>FBASE</text>
        </svg>
      );

    case 'siemens':
      return (
        <svg viewBox="0 0 180 110" className="h-24 w-40" aria-hidden="true">
          <rect x="28" y="22" width="124" height="66" rx="8" fill="var(--bg)" stroke={color} strokeOpacity="0.55" strokeWidth="1.4" />
          <line x1="28" y1="36" x2="152" y2="36" stroke={color} strokeOpacity="0.28" />
          <circle cx="38" cy="29" r="2" fill={color} fillOpacity="0.65" />
          <circle cx="45" cy="29" r="2" fill={color} fillOpacity="0.4" />
          <circle cx="52" cy="29" r="2" fill={color} fillOpacity="0.25" />
          {[0, 1, 2].map((col) => (
            <g key={col}>
              <rect x={38 + col * 37} y="44" width="30" height="14" rx="3" fill={color} fillOpacity={col === 1 ? 0.25 : 0.1} stroke={color} strokeOpacity="0.35" />
              <rect x={38 + col * 37} y="63" width="30" height="14" rx="3" fill={color} fillOpacity="0.08" stroke={color} strokeOpacity="0.25" />
            </g>
          ))}
        </svg>
      );

    case 'warehouse':
      return (
        <svg viewBox="0 0 180 110" className="h-24 w-40" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => {
            const c = i % 4;
            const r = Math.floor(i / 4);
            const active = i === 1 || i === 5 || i === 6 || i === 10;
            return (
              <rect
                key={i}
                x={32 + c * 30}
                y={24 + r * 22}
                width="24"
                height="15"
                rx="3"
                fill={active ? color : 'var(--bg)'}
                fillOpacity={active ? 0.32 : 1}
                stroke={color}
                strokeOpacity={active ? 0.85 : 0.28}
              />
            );
          })}
        </svg>
      );

    case 'ulp':
      return (
        <svg viewBox="0 0 180 110" className="h-24 w-40" aria-hidden="true">
          {[0, 1, 2].map((i) => {
            const x = 18 + i * 52;
            return (
              <g key={i}>
                <rect x={x} y="34" width="40" height="42" rx="6" fill={color} fillOpacity="0.12" stroke={color} strokeOpacity="0.65" strokeWidth="1.4" />
                <text x={x + 20} y="52" textAnchor="middle" fontSize="7.5" className="font-mono-tech" fill="var(--ink)">
                  #{i + 1}
                </text>
                <text x={x + 20} y="65" textAnchor="middle" fontSize="6.5" className="font-mono-tech" fill={color}>
                  SHA
                </text>
                {i < 2 && <line x1={x + 40} y1="55" x2={x + 52} y2="55" stroke={color} strokeWidth="1.6" />}
              </g>
            );
          })}
        </svg>
      );

    case 'tum':
    case 'itu':
      return (
        <svg viewBox="0 0 180 110" className="h-24 w-40" aria-hidden="true">
          <polygon
            points="90,20 144,44 90,68 36,44"
            fill={color}
            fillOpacity="0.14"
            stroke={color}
            strokeOpacity="0.7"
            strokeWidth="1.6"
          />
          <path d="M 56 54 V 74 C 56 82 124 82 124 74 V 54" fill="none" stroke={color} strokeOpacity="0.55" strokeWidth="1.5" />
          <line x1="144" y1="44" x2="144" y2="70" stroke={color} strokeWidth="1.5" />
          <circle cx="144" cy="72" r="2.8" fill={color} />
        </svg>
      );

    case 'stem':
      return (
        <svg viewBox="0 0 180 110" className="h-24 w-40" aria-hidden="true">
          <circle cx="74" cy="56" r="22" fill={color} fillOpacity="0.12" stroke={color} strokeOpacity="0.7" strokeWidth="1.6" strokeDasharray="6 4" />
          <circle cx="74" cy="56" r="8" fill="var(--bg)" stroke={color} strokeWidth="1.5" />
          <circle cx="112" cy="44" r="14" fill={color} fillOpacity="0.16" stroke={color} strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="5 3" />
          <circle cx="112" cy="44" r="5" fill="var(--bg)" stroke={color} strokeWidth="1.4" />
          <circle cx="110" cy="76" r="9" fill={color} fillOpacity="0.2" stroke={color} strokeOpacity="0.6" />
        </svg>
      );
  }
}

export function ExperienceVisual({ kind, city, tone }: ExperienceVisualProps) {
  const color = TONE_HEX[tone];
  const { tag, code } = META[kind];

  return (
    <div
      className="eng-grid relative flex h-full min-h-[140px] flex-col items-center justify-between overflow-hidden border-b p-4 md:min-h-[180px] md:border-r md:border-b-0"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg-soft)',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${color}1f 0%, transparent 68%)`,
        }}
      />

      <div className="relative flex w-full items-center justify-between font-mono-tech text-[10px]">
        <span style={{ color }}>{tag}</span>
        <span style={{ color: 'var(--ink-subtle)' }}>{city === 'Munich' ? 'MUC' : 'IST'}</span>
      </div>

      <div className="relative my-1 flex items-center justify-center">
        <Motif kind={kind} color={color} />
      </div>

      <div
        className="relative rounded-md border px-2 py-0.5 font-mono-tech text-[10px] tracking-wider"
        style={{
          borderColor: `${color}44`,
          backgroundColor: 'var(--surface)',
          color: 'var(--ink-muted)',
        }}
      >
        {code}
      </div>
    </div>
  );
}
