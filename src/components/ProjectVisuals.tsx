import type { ProjectItem } from '../data/portfolio';

export function ProjectVisual({ kind }: { kind: ProjectItem['visual'] }) {
  switch (kind) {
    case 'leo':
      return (
        <svg viewBox="0 0 420 148" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="earthGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#45a7a8" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#45a7a8" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          {/* Orbit rings */}
          <ellipse
            cx="210"
            cy="195"
            rx="240"
            ry="135"
            fill="none"
            stroke="#45a7a8"
            strokeOpacity="0.18"
            strokeDasharray="3 5"
          />
          <ellipse
            cx="210"
            cy="195"
            rx="200"
            ry="108"
            fill="none"
            stroke="#e59a3c"
            strokeOpacity="0.22"
            strokeDasharray="2 4"
          />
          {/* Earth limb */}
          <ellipse cx="210" cy="215" rx="220" ry="96" fill="url(#earthGrad)" stroke="#45a7a8" strokeOpacity="0.35" />

          {/* Ground checkpoints */}
          {[
            { x: 66, y: 132, label: 'SRC' },
            { x: 162, y: 121, label: 'CP₁' },
            { x: 262, y: 121, label: 'CP₂' },
            { x: 354, y: 132, label: 'DST' },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.x} cy={pt.y} r="3.5" fill="#45a7a8" />
              <text
                x={pt.x}
                y={pt.y + 12}
                textAnchor="middle"
                fontSize="8"
                className="font-mono-tech"
                fill="var(--ink-subtle)"
              >
                {pt.label}
              </text>
            </g>
          ))}

          {/* Animated packet route via LEO satellites */}
          <path
            d="M 66 132 L 96 78 L 162 56 L 262 56 L 324 78 L 354 132"
            fill="none"
            stroke="#e59a3c"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="animate-dash-flow"
          />

          {/* Checkpoint projection beams */}
          <line x1="162" y1="56" x2="162" y2="121" stroke="#45a7a8" strokeOpacity="0.3" strokeDasharray="2 3" />
          <line x1="262" y1="56" x2="262" y2="121" stroke="#45a7a8" strokeOpacity="0.3" strokeDasharray="2 3" />

          {/* Satellites */}
          {[
            { x: 96, y: 78 },
            { x: 162, y: 56 },
            { x: 262, y: 56 },
            { x: 324, y: 78 },
            { x: 212, y: 34, dim: true },
          ].map((sat, i) => (
            <g key={i} className="animate-orbit-drift" style={{ animationDelay: `${i * 0.45}s` }}>
              <rect
                x={sat.x - 10}
                y={sat.y - 3}
                width="6"
                height="6"
                rx="1"
                fill={sat.dim ? '#78736a' : '#45a7a8'}
                fillOpacity={sat.dim ? 0.35 : 0.85}
              />
              <rect
                x={sat.x - 3}
                y={sat.y - 3}
                width="6"
                height="6"
                rx="1.5"
                fill={sat.dim ? '#78736a' : '#e59a3c'}
                fillOpacity={sat.dim ? 0.4 : 1}
              />
              <rect
                x={sat.x + 4}
                y={sat.y - 3}
                width="6"
                height="6"
                rx="1"
                fill={sat.dim ? '#78736a' : '#45a7a8'}
                fillOpacity={sat.dim ? 0.35 : 0.85}
              />
            </g>
          ))}

          <text x="14" y="20" fontSize="8.5" className="font-mono-tech" fill="var(--ink-subtle)">
            OMNeT++ // FLoRaSat · GCR
          </text>
        </svg>
      );

    case 'pki':
      return (
        <svg viewBox="0 0 420 148" className="h-full w-full" aria-hidden="true">
          {[
            { x: 40, label: 'Root CA', sub: 'X.509', color: '#e59a3c' },
            { x: 162, label: 'Interm. CA', sub: 'OpenSSL', color: '#45a7a8' },
            { x: 284, label: 'IoT Device', sub: 'Verified ✓', color: '#7ea87b' },
          ].map((node, i) => (
            <g key={node.label}>
              <rect
                x={node.x}
                y="46"
                width="96"
                height="54"
                rx="10"
                fill="var(--bg)"
                stroke={node.color}
                strokeOpacity="0.6"
                strokeWidth="1.4"
              />
              <text x={node.x + 48} y="70" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
                {node.label}
              </text>
              <text
                x={node.x + 48}
                y="87"
                textAnchor="middle"
                fontSize="9"
                className="font-mono-tech"
                fill={node.color}
              >
                {node.sub}
              </text>
              {i < 2 && (
                <line
                  x1={node.x + 96}
                  y1="73"
                  x2={node.x + 122}
                  y2="73"
                  stroke="#e59a3c"
                  strokeWidth="1.8"
                  strokeDasharray="4 4"
                  className="animate-dash-flow"
                />
              )}
            </g>
          ))}
          <text x="14" y="20" fontSize="8.5" className="font-mono-tech" fill="var(--ink-subtle)">
            DOCKER // CI/CD · −40% RUNTIME
          </text>
        </svg>
      );

    case 'biocentral':
      return (
        <svg viewBox="0 0 320 112" className="h-full w-full" aria-hidden="true">
          <path
            d="M 16 78 Q 68 28, 120 62 T 224 44 T 304 58 L 304 96 L 16 96 Z"
            fill="#45a7a8"
            fillOpacity="0.12"
          />
          <path
            d="M 16 78 Q 68 28, 120 62 T 224 44 T 304 58"
            fill="none"
            stroke="#45a7a8"
            strokeWidth="2"
          />
          <path
            d="M 16 86 Q 90 66, 160 72 T 304 42"
            fill="none"
            stroke="#e59a3c"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          {[
            [68, 45],
            [120, 62],
            [178, 38],
            [224, 44],
            [268, 49],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="3.5" fill={i === 2 ? '#e59a3c' : '#45a7a8'} />
          ))}
          <text x="12" y="18" fontSize="8" className="font-mono-tech" fill="var(--ink-subtle)">
            BAYESIAN OPT // FLUTTER WEB
          </text>
        </svg>
      );

    case 'sdk':
      return (
        <svg viewBox="0 0 320 112" className="h-full w-full" aria-hidden="true">
          <rect x="118" y="34" width="84" height="44" rx="10" fill="var(--accent-soft)" stroke="#e59a3c" />
          <text x="160" y="60" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--accent)">
            HMSCore
          </text>
          {[
            { x: 18, y: 24, label: 'Flutter' },
            { x: 18, y: 64, label: 'pub.dev' },
            { x: 232, y: 24, label: '.NET / C#' },
            { x: 232, y: 64, label: 'NuGet' },
          ].map((b) => (
            <g key={b.label}>
              <rect x={b.x} y={b.y} width="70" height="24" rx="6" fill="var(--bg)" stroke="var(--border-strong)" />
              <text
                x={b.x + 35}
                y={b.y + 15}
                textAnchor="middle"
                fontSize="8.5"
                className="font-mono-tech"
                fill="var(--ink-muted)"
              >
                {b.label}
              </text>
              <line
                x1={b.x < 100 ? b.x + 70 : b.x}
                y1={b.y + 12}
                x2={b.x < 100 ? 118 : 202}
                y2="56"
                stroke="#45a7a8"
                strokeOpacity="0.45"
              />
            </g>
          ))}
        </svg>
      );

    case 'apps':
      return (
        <svg viewBox="0 0 320 112" className="h-full w-full" aria-hidden="true">
          {['UniPubs', 'Futgolf', 'ParkYerim', 'AppyHour'].map((name, i) => {
            const x = 18 + i * 74;
            return (
              <g key={name}>
                <rect
                  x={x}
                  y={22 + (i % 2) * 8}
                  width="62"
                  height="68"
                  rx="10"
                  fill="var(--bg)"
                  stroke={i % 2 === 0 ? '#45a7a8' : '#e59a3c'}
                  strokeOpacity="0.55"
                />
                <rect x={x + 21} y={27 + (i % 2) * 8} width="20" height="2.5" rx="1.2" fill="var(--border-strong)" />
                <text
                  x={x + 31}
                  y={60 + (i % 2) * 8}
                  textAnchor="middle"
                  fontSize="7.8"
                  fontWeight="600"
                  fill="var(--ink)"
                >
                  {name}
                </text>
              </g>
            );
          })}
        </svg>
      );

    case 'ulp':
      return (
        <svg viewBox="0 0 320 112" className="h-full w-full" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => {
            const x = 20 + i * 74;
            return (
              <g key={i}>
                <rect x={x} y="38" width="54" height="38" rx="7" fill="var(--bg)" stroke="#7ea87b" strokeOpacity="0.65" />
                <text
                  x={x + 27}
                  y="55"
                  textAnchor="middle"
                  fontSize="8.5"
                  className="font-mono-tech"
                  fill="var(--ink)"
                >
                  LOG #{i + 1}
                </text>
                <text
                  x={x + 27}
                  y="67"
                  textAnchor="middle"
                  fontSize="7"
                  className="font-mono-tech"
                  fill="#7ea87b"
                >
                  H(m{i + 1})
                </text>
                {i < 3 && (
                  <line x1={x + 54} y1="57" x2={x + 74} y2="57" stroke="#7ea87b" strokeWidth="1.6" />
                )}
              </g>
            );
          })}
          <text x="12" y="18" fontSize="8" className="font-mono-tech" fill="var(--ink-subtle)">
            TAMPER-EVIDENT CHAIN // JAVA
          </text>
        </svg>
      );

    case 'warehouse':
      return (
        <svg viewBox="0 0 320 112" className="h-full w-full" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, i) => {
            const col = i % 6;
            const row = Math.floor(i / 6);
            const hot = i === 1 || i === 2 || i === 7 || i === 13;
            return (
              <rect
                key={i}
                x={32 + col * 44}
                y={24 + row * 24}
                width="34"
                height="16"
                rx="3.5"
                fill={hot ? '#e59a3c' : 'var(--bg)'}
                fillOpacity={hot ? 0.55 : 1}
                stroke={hot ? '#e59a3c' : 'var(--border-strong)'}
              />
            );
          })}
          <text x="12" y="16" fontSize="8" className="font-mono-tech" fill="var(--ink-subtle)">
            SLOTTING OPT // PYTHON + KOTLIN
          </text>
        </svg>
      );
  }
}
