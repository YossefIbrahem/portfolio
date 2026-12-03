import { useEffect, useMemo, useRef } from 'react';
import { reduceMotion } from './ui.jsx';

/* Generative SVG thumbnails for projects without screenshots. */

const seeded = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const Grid = () => (
  <>
    <rect width="320" height="180" fill="#0a0c12" />
    <g stroke="rgba(255,255,255,.05)">
      {[1, 2, 3, 4, 5, 6, 7].map((i) => <path key={'v' + i} d={`M${i * 40} 0v180`} />)}
      {[1, 2, 3].map((i) => <path key={'h' + i} d={`M0 ${i * 45}h320`} />)}
    </g>
  </>
);

const label = { fill: '#8b93a7', fontFamily: 'JetBrains Mono, monospace', fontSize: 10 };
const value = { fill: '#e8ebf4', fontFamily: 'JetBrains Mono, monospace', fontSize: 13 };

function Roc() {
  const pts = Array.from({ length: 41 }, (_, i) => {
    const x = i / 40, y = Math.pow(x, 0.32);
    return `${30 + x * 260},${160 - y * 135}`;
  }).join(' ');
  return (
    <>
      <Grid />
      <defs>
        <linearGradient id="rg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#a78bfa" stopOpacity=".35" /><stop offset="1" stopColor="#a78bfa" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M30 160 L290 25" stroke="rgba(255,255,255,.2)" strokeDasharray="4 4" />
      <polygon points={`30,160 ${pts} 290,160`} fill="url(#rg)" />
      <polyline points={pts} fill="none" stroke="#a78bfa" strokeWidth="2.5" />
      <text x="196" y="140" style={value}>AUC 0.84</text>
      <text x="30" y="22" style={label}>ROC · test set</text>
    </>
  );
}

function Scatter() {
  const dots = useMemo(() => {
    const r = seeded(42);
    return Array.from({ length: 140 }, () => {
      const x = r(), n = (r() + r() + r() - 1.5) * 0.16, y = Math.min(1, Math.max(0, x + n));
      return { cx: 30 + x * 260, cy: 160 - y * 135, c: Math.abs(n) < 0.08 ? '#22d3ee' : '#a78bfa' };
    });
  }, []);
  return (
    <>
      <Grid />
      <path d="M30 160 L290 25" stroke="#f472b6" strokeWidth="1.5" strokeDasharray="5 4" />
      {dots.map((d, i) => <circle key={i} cx={d.cx} cy={d.cy} r="2.4" fill={d.c} opacity=".75" />)}
      <text x="30" y="22" style={label}>actual vs predicted · log rent</text>
      <text x="222" y="150" style={value}>R² 0.83</text>
    </>
  );
}

function Clusters() {
  const cs = [[85, 70, '#22d3ee', 'A'], [150, 120, '#a78bfa', 'B'], [225, 65, '#f472b6', 'C'], [255, 135, '#34d399', 'D']];
  const dots = useMemo(() => {
    const r = seeded(7);
    return cs.flatMap(([cx, cy, c]) => Array.from({ length: 34 }, () => {
      const a = r() * 6.28, rad = Math.sqrt(r()) * 34;
      return { x: cx + Math.cos(a) * rad, y: cy + Math.sin(a) * rad * 0.8, c };
    }));
  }, []);
  return (
    <>
      <Grid />
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r="2.3" fill={d.c} opacity=".7" />)}
      {cs.map(([cx, cy, c, l]) => (
        <g key={l}>
          <circle cx={cx} cy={cy} r="9" fill="#0a0c12" stroke={c} strokeWidth="2" />
          <text x={cx} y={cy + 4} textAnchor="middle" fill={c} fontFamily="Space Grotesk" fontWeight="700" fontSize="11">{l}</text>
        </g>
      ))}
      <text x="20" y="22" style={label}>4 customer segments</text>
    </>
  );
}

function Qr() {
  const cells = useMemo(() => {
    const r = seeded(11), out = [];
    for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) {
      const f = (i < 3 && j < 3) || (i < 3 && j > 9) || (i > 9 && j < 3);
      if (f || r() > 0.52) out.push({ x: 24 + j * 8, y: 26 + i * 8, f });
    }
    return out;
  }, []);
  return (
    <>
      <Grid />
      {cells.map((c, i) => <rect key={i} x={c.x} y={c.y} width="7" height="7" rx="1.5" fill={c.f ? '#22d3ee' : '#a78bfa'} opacity={c.f ? 1 : 0.75} />)}
      <path d="M150 82h40" stroke="#8b93a7" strokeDasharray="3 4" />
      <path d="M186 76l8 6-8 6" fill="none" stroke="#8b93a7" />
      <rect x="206" y="56" width="90" height="52" rx="10" fill="none" stroke="#34d399" strokeWidth="2" />
      <text x="251" y="80" textAnchor="middle" fill="#34d399" fontFamily="JetBrains Mono" fontSize="11">RELAY</text>
      <text x="251" y="96" textAnchor="middle" fill="#e8ebf4" fontFamily="JetBrains Mono" fontSize="11">OPEN ✓</text>
      <text x="24" y="150" style={label}>pass 04 815 162 · verify → gate</text>
    </>
  );
}

function Rescue() {
  const cols = ['#34d399', '#fbbf24', '#fb923c', '#f43f5e'];
  const blds = useMemo(() => {
    const r = seeded(99);
    return Array.from({ length: 46 }, () => {
      const x = 20 + r() * 270, y = 24 + r() * 120, w = 10 + r() * 18, h = 8 + r() * 14;
      const d = Math.min(3, Math.floor(Math.hypot(x - 200, y - 90) < 70 ? r() * 4 : r() * 1.6));
      return { x, y, w, h, c: cols[d] };
    });
  }, []);
  return (
    <>
      <Grid />
      {blds.map((b, i) => <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="2" fill={b.c} fillOpacity=".22" stroke={b.c} strokeWidth="1.2" />)}
      <path d="M10 160 C80 140 110 120 150 118 S230 70 310 40" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeDasharray="6 5" />
      <text x="20" y="18" style={label}>damage map · safe route</text>
    </>
  );
}

function Waves() {
  const paths = Array.from({ length: 14 }, (_, k) => {
    let d = `M0 ${40 + k * 9}`;
    for (let x = 0; x <= 320; x += 10) d += ` L${x} ${40 + k * 9 + Math.sin(x / 38 + k * 0.55) * 14 * Math.sin(k / 4 + 1)}`;
    return d;
  });
  return (
    <>
      <rect width="320" height="180" fill="#0a0c12" />
      <defs>
        <linearGradient id="sg" x1="0" x2="1">
          <stop offset="0" stopColor="#22d3ee" /><stop offset=".5" stopColor="#a78bfa" /><stop offset="1" stopColor="#f472b6" />
        </linearGradient>
      </defs>
      {paths.map((d, k) => <path key={k} d={d} fill="none" stroke="url(#sg)" strokeWidth="1.3" opacity={0.25 + k / 20} />)}
      <text x="20" y="160" fill="#e8ebf4" fontFamily="Space Grotesk" fontWeight="700" fontSize="22">Slaezy</text>
    </>
  );
}

function Pulse() {
  const ref = useRef(null);
  useEffect(() => {
    if (reduceMotion()) return;
    const p = ref.current, L = p.getTotalLength();
    p.style.strokeDasharray = `${L * 0.35} ${L}`;
    let off = 0, raf;
    const a = () => { off = (off + 3) % (L * 1.35); p.style.strokeDashoffset = -off + L * 0.35; raf = requestAnimationFrame(a); };
    a();
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <>
      <defs>
        <linearGradient id="ep" x1="0" x2="1"><stop offset="0" stopColor="#22d3ee" /><stop offset="1" stopColor="#f472b6" /></linearGradient>
        <radialGradient id="eg" cx=".5" cy=".5" r=".6"><stop offset="0" stopColor="#a78bfa" stopOpacity=".35" /><stop offset="1" stopColor="#0a0c12" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="320" height="180" fill="#0a0c12" /><rect width="320" height="180" fill="url(#eg)" />
      <g stroke="rgba(255,255,255,.06)"><path d="M0 45h320M0 90h320M0 135h320" /></g>
      <path ref={ref} d="M0 100 L60 100 L75 100 L88 52 L102 140 L116 78 L128 100 L190 100 L204 100 L216 64 L230 128 L242 100 L320 100" fill="none" stroke="url(#ep)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="20" y="34" fill="#e8ebf4" fontFamily="Space Grotesk, sans-serif" fontWeight="600" fontSize="20">EduPulse AI</text>
      <text x="20" y="160" style={label}>live lecture pulse · engagement · at-risk</text>
    </>
  );
}

const arts = { roc: Roc, scatter: Scatter, clusters: Clusters, qr: Qr, rescue: Rescue, waves: Waves, pulse: Pulse };

export default function ProjectArt({ type }) {
  const Art = arts[type];
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Art />
    </svg>
  );
}
