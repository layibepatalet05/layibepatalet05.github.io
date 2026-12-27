import type { ProjectCategory } from '../../data/projects';

/**
 * Generated illustration for a project card, one motif per category.
 * Pure SVG (no screenshots needed, nothing confidential shown); the subtle
 * motion is CSS-only and stops with prefers-reduced-motion.
 */
export function ProjectVisual({ category }: { category: ProjectCategory }) {
  return (
    <svg aria-hidden viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" className="pv h-full w-full text-accent-2">
      {category === 'research' && <Neural />}
      {category === 'pam' && <Bastion />}
      {category === 'infrastructure' && <Racks />}
      {category === 'audit' && <Radar />}
    </svg>
  );
}

function Neural() {
  const layers = [
    [30, 50, 70, 90, 110],
    [40, 62, 84, 106],
    [50, 75, 100],
    [60, 90],
  ];
  const xs = [70, 135, 200, 260];
  return (
    <g>
      {layers.slice(0, -1).map((ys, li) =>
        ys.flatMap((y, i) =>
          layers[li + 1].map((y2, j) => (
            <line key={`${li}-${i}-${j}`} x1={xs[li]} y1={y} x2={xs[li + 1]} y2={y2} stroke="currentColor" strokeOpacity="0.16" />
          )),
        ),
      )}
      {layers.map((ys, li) =>
        ys.map((y, i) => (
          <circle
            key={`n${li}-${i}`}
            className="pv-pulse"
            style={{ animationDelay: `${(li * 0.35 + i * 0.12).toFixed(2)}s` }}
            cx={xs[li]}
            cy={y}
            r={li === 3 ? 6 : 4.5}
            fill="currentColor"
            fillOpacity={li === 3 ? 0.85 : 0.45}
          />
        )),
      )}
    </g>
  );
}

function Bastion() {
  const users = [35, 70, 105];
  const targets = [30, 58, 86, 114];
  return (
    <g>
      {users.map((y) => (
        <g key={`u${y}`}>
          <line x1="58" y1={y} x2="138" y2="70" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 4" className="pv-dash" />
          <circle cx="48" cy={y} r="8" fill="none" stroke="currentColor" strokeOpacity="0.6" />
        </g>
      ))}
      {targets.map((y) => (
        <g key={`t${y}`}>
          <line x1="182" y1="70" x2="250" y2={y} stroke="currentColor" strokeOpacity="0.3" />
          <rect x="252" y={y - 8} width="34" height="16" rx="3" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeOpacity="0.45" />
        </g>
      ))}
      <path d="M160 38 l22 9 v18 c0 15 -10 25 -22 30 c-12 -5 -22 -15 -22 -30 v-18 z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.5" />
      <rect x="152" y="66" width="16" height="12" rx="2" fill="currentColor" fillOpacity="0.85" />
      <path d="M155 66 v-4 a5 5 0 0 1 10 0 v4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </g>
  );
}

function Racks() {
  return (
    <g>
      {[0, 1, 2].map((r) => (
        <g key={r} transform={`translate(${70 + r * 64} 22)`}>
          <rect width="52" height="96" rx="5" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.35" />
          {[0, 1, 2, 3, 4].map((s) => (
            <g key={s} transform={`translate(6 ${8 + s * 17})`}>
              <rect width="40" height="12" rx="2" fill="currentColor" fillOpacity="0.1" />
              <circle
                className="pv-blink"
                style={{ animationDelay: `${((r * 5 + s) * 0.37) % 2.4}s` }}
                cx="33"
                cy="6"
                r="2"
                fill="currentColor"
              />
              <rect x="5" y="5" width="16" height="2" rx="1" fill="currentColor" fillOpacity="0.35" />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

function Radar() {
  return (
    <g transform="translate(160 70)">
      {[18, 36, 54].map((r) => (
        <circle key={r} r={r} fill="none" stroke="currentColor" strokeOpacity="0.22" />
      ))}
      <line x1="-60" x2="60" stroke="currentColor" strokeOpacity="0.15" />
      <line y1="-60" y2="60" stroke="currentColor" strokeOpacity="0.15" />
      <g className="pv-sweep">
        <path d="M0 0 L54 0 A54 54 0 0 0 38 -38 Z" fill="currentColor" fillOpacity="0.22" />
        <line x2="54" stroke="currentColor" strokeWidth="1.5" />
      </g>
      {[
        [22, -14],
        [-30, 20],
        [12, 38],
        [-40, -22],
      ].map(([x, y], i) => (
        <circle key={i} className="pv-pulse" style={{ animationDelay: `${i * 0.6}s` }} cx={x} cy={y} r="3" fill="currentColor" />
      ))}
    </g>
  );
}
