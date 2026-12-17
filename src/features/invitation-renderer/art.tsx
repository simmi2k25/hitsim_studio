/**
 * Original vector artwork for the launch templates.
 * Every shape here is drawn in code for Hitsim Studio — no third-party artwork —
 * so these templates carry no licensing risk. Canvas: 360 × 640 (9:16).
 */
import type { ArtKey } from "@/lib/templates";

type P = { x: number; y: number };
const W = 360;
const H = 640;

/* ---------------------------- shared motifs ---------------------------- */

function petalPath(r: number) {
  // Cherry-blossom petal with a notched tip
  return `M0 0 C ${-r * 0.55} ${-r * 0.3} ${-r * 0.6} ${-r * 0.95} ${-r * 0.14} ${-r} Q 0 ${-r * 0.86} ${r * 0.14} ${-r} C ${r * 0.6} ${-r * 0.95} ${r * 0.55} ${-r * 0.3} 0 0 Z`;
}

function Blossom({ x, y, r, fill, edge, rot = 0 }: P & { r: number; fill: string; edge: string; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={petalPath(r)} fill={fill} stroke={edge} strokeWidth={0.6} transform={`rotate(${i * 72})`} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i * 45 * Math.PI) / 180;
        const ex = Math.cos(a) * r * 0.48;
        const ey = Math.sin(a) * r * 0.48;
        return (
          <g key={i}>
            <line x1={0} y1={0} x2={ex} y2={ey} stroke="#a83a55" strokeWidth={0.6} />
            <circle cx={ex} cy={ey} r={r * 0.06} fill="#e0b13c" />
          </g>
        );
      })}
      <circle r={r * 0.2} fill="#a83a55" />
    </g>
  );
}

function Leaf({ x, y, len, rot, fill, vein = true }: P & { len: number; rot: number; fill: string; vein?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M0 0 Q ${len * 0.5} ${-len * 0.3} ${len} 0 Q ${len * 0.5} ${len * 0.3} 0 0 Z`} fill={fill} />
      {vein && <path d={`M0 0 L ${len * 0.9} 0`} stroke="#ffffff" strokeOpacity={0.35} strokeWidth={0.7} />}
    </g>
  );
}

function Rose({ x, y, r, outer, inner }: P & { r: number; outer: string; inner: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={outer} />
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse
          key={i}
          cx={0}
          cy={-r * 0.55}
          rx={r * 0.55}
          ry={r * 0.5}
          fill={inner}
          opacity={0.55}
          transform={`rotate(${i * 72 + 20})`}
        />
      ))}
      <circle r={r * 0.5} fill={outer} />
      <path
        d={`M ${-r * 0.3} 0 A ${r * 0.3} ${r * 0.3} 0 1 1 0 ${r * 0.3} A ${r * 0.18} ${r * 0.18} 0 1 1 ${r * 0.12} ${-r * 0.05}`}
        stroke={inner}
        strokeWidth={r * 0.1}
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
}

function Marigold({ x, y, r, tone }: P & { r: number; tone: "orange" | "yellow" }) {
  const outer = tone === "orange" ? "#e8780c" : "#f2b01e";
  const mid = tone === "orange" ? "#f39a1f" : "#f8c94a";
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
        <circle key={i} cx={Math.cos((i * Math.PI) / 5) * r * 0.62} cy={Math.sin((i * Math.PI) / 5) * r * 0.62} r={r * 0.45} fill={outer} />
      ))}
      <circle r={r * 0.68} fill={mid} />
      <circle r={r * 0.3} fill={outer} opacity={0.8} />
    </g>
  );
}

/* ------------------------------ templates ------------------------------ */

function IvoryArt() {
  const gold = "#a88a5c";
  const corner = (x: number, y: number, sx: number, sy: number) => (
    <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`} stroke={gold} fill="none" strokeWidth={0.8}>
      <path d="M0 26 L0 0 L26 0" />
      <path d="M6 18 Q6 6 18 6" />
      <circle cx={6} cy={6} r={1.6} fill={gold} stroke="none" />
    </g>
  );
  const sprig = (y: number, flip: boolean) => (
    <g transform={`translate(180 ${y}) scale(1 ${flip ? -1 : 1})`}>
      <path d="M-46 0 Q0 -10 46 0" stroke="#8f9a83" strokeWidth={0.9} fill="none" />
      {[-36, -24, -12, 12, 24, 36].map((dx, i) => (
        <Leaf key={i} x={dx} y={-2 - (6 - Math.abs(dx) / 8)} len={14} rot={dx < 0 ? -140 : -40} fill="#a7b29c" vein={false} />
      ))}
      <circle cx={0} cy={-6} r={3} fill={gold} />
    </g>
  );
  return (
    <>
      <defs>
        <radialGradient id="iv-bg" cx="50%" cy="45%" r="75%">
          <stop offset="0" stopColor="#fffdf9" />
          <stop offset="1" stopColor="#f3ece1" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#iv-bg)" />
      <rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke={gold} strokeWidth={0.9} />
      <rect x={23} y={23} width={W - 46} height={H - 46} fill="none" stroke={gold} strokeWidth={0.45} />
      {corner(30, 30, 1, 1)}
      {corner(W - 30, 30, -1, 1)}
      {corner(30, H - 30, 1, -1)}
      {corner(W - 30, H - 30, -1, -1)}
      {sprig(76, false)}
      {sprig(H - 76, true)}
    </>
  );
}

function BlossomArt() {
  const branch = (
    <g>
      <path d="M-20 60 C 40 40, 90 18, 190 6" stroke="#6b4a42" strokeWidth={4.5} fill="none" strokeLinecap="round" />
      <path d="M60 36 C 70 70, 60 100, 28 130" stroke="#6b4a42" strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <path d="M120 22 C 135 40, 150 52, 175 58" stroke="#6b4a42" strokeWidth={2} fill="none" strokeLinecap="round" />
      <Leaf x={150} y={14} len={22} rot={-25} fill="#8ca36d" />
      <Leaf x={70} y={70} len={18} rot={120} fill="#8ca36d" />
      <Blossom x={30} y={44} r={24} fill="#f6c9d2" edge="#e59aab" rot={8} />
      <Blossom x={82} y={28} r={19} fill="#f9d8de" edge="#e9a6b5" rot={30} />
      <Blossom x={118} y={58} r={21} fill="#f3b8c5" edge="#dd8ea1" rot={-12} />
      <Blossom x={50} y={96} r={17} fill="#fbe0e5" edge="#e9a6b5" rot={50} />
      <Blossom x={160} y={34} r={14} fill="#f6c9d2" edge="#e59aab" rot={15} />
      <Blossom x={22} y={136} r={16} fill="#f3b8c5" edge="#dd8ea1" rot={-30} />
      <Blossom x={176} y={60} r={10} fill="#fbe0e5" edge="#e9a6b5" />
      {[
        [198, 4],
        [96, 92],
        [8, 160],
        [138, 10],
      ].map(([bx, by], i) => (
        <ellipse key={i} cx={bx} cy={by} rx={4.5} ry={6.5} fill="#c43d63" transform={`rotate(${i * 40 - 30} ${bx} ${by})`} />
      ))}
    </g>
  );
  const fallingPetals: [number, number, number][] = [
    [250, 90, 20], [300, 150, -40], [220, 170, 60], [320, 260, 10], [40, 230, -20],
    [70, 420, 45], [30, 330, 80], [300, 400, -60], [120, 520, 30], [200, 600, -10],
  ];
  return (
    <>
      <defs>
        <linearGradient id="bl-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdf3f1" />
          <stop offset="1" stopColor="#f9e3e2" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bl-bg)" />
      <rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke="#d9a1aa" strokeWidth={0.6} rx={6} />
      {branch}
      <g transform={`rotate(180 ${W / 2} ${H / 2})`}>{branch}</g>
      {fallingPetals.map(([x, y, r], i) => (
        <path key={i} d={petalPath(7)} fill="#f2b9c5" opacity={0.75} transform={`translate(${x} ${y}) rotate(${r})`} />
      ))}
    </>
  );
}

function MarigoldArt() {
  const strands = Array.from({ length: 10 }, (_, i) => 18 + i * 36);
  return (
    <>
      <defs>
        <radialGradient id="mg-bg" cx="50%" cy="50%" r="70%">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#fbe9c9" />
        </radialGradient>
        <pattern id="mg-dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="0.9" fill="#d9a441" opacity="0.35" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#mg-bg)" />
      <rect width={W} height={H} fill="url(#mg-dots)" />
      <rect x={10} y={10} width={W - 20} height={H - 20} fill="none" stroke="#7a1f2b" strokeWidth={1.6} />
      <rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke="#c27a12" strokeWidth={0.8} />

      {/* Toran: mango leaves + hanging marigold strands */}
      {strands.map((x, i) =>
        i < strands.length - 1 ? <Leaf key={`l${i}`} x={x + 18} y={14} len={30} rot={90} fill={i % 2 ? "#3f7a3a" : "#5a9446"} /> : null,
      )}
      {strands.map((x, i) => {
        const count = i % 2 === 0 ? 5 : 3;
        return (
          <g key={`s${i}`}>
            <line x1={x} y1={10} x2={x} y2={14 + count * 15} stroke="#a0522d" strokeWidth={0.8} />
            {Array.from({ length: count }, (_, k) => (
              <Marigold key={k} x={x} y={22 + k * 15} r={7.5} tone={(k + i) % 2 ? "yellow" : "orange"} />
            ))}
            <path
              d={`M${x - 3} ${16 + count * 15 + 6} L${x + 3} ${16 + count * 15 + 6} L${x} ${16 + count * 15 + 16} Z`}
              fill="#7a1f2b"
            />
          </g>
        );
      })}
      {Array.from({ length: 24 }, (_, i) => (
        <Marigold key={`t${i}`} x={8 + i * 15} y={10} r={7} tone={i % 2 ? "orange" : "yellow"} />
      ))}

      {/* Lotus */}
      <g transform="translate(180 585)">
        {[-60, -30, 0, 30, 60].map((a, i) => (
          <path
            key={i}
            d="M0 0 C -14 -18 -10 -40 0 -52 C 10 -40 14 -18 0 0 Z"
            fill={i % 2 ? "#e2708f" : "#ef9ab0"}
            stroke="#b84a6a"
            strokeWidth={0.7}
            transform={`rotate(${a})`}
          />
        ))}
        <path d="M-46 4 Q0 22 46 4" stroke="#3f7a3a" strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
      {/* Diyas */}
      {[78, 282].map((x) => (
        <g key={x} transform={`translate(${x} 598)`}>
          <ellipse cx={0} cy={-18} rx={4} ry={9} fill="#f7b733" />
          <ellipse cx={0} cy={-16} rx={2} ry={5} fill="#fff1b8" />
          <path d="M-18 -6 Q0 14 18 -6 Z" fill="#b5541c" />
          <path d="M-18 -6 L18 -6" stroke="#7a1f2b" strokeWidth={1.4} />
        </g>
      ))}
    </>
  );
}

/** Builds a scalloped (multifoil) Mughal arch opening */
function jharokhaOpening(left: number, right: number, spring: number, apex: number, lobes: number) {
  const mid = (left + right) / 2;
  const pts: P[] = [];
  for (let i = 0; i <= lobes; i++) {
    const t = i / lobes;
    const f = 0.72 * Math.sqrt(1 - (1 - t) ** 2) + 0.28 * t;
    pts.push({ x: left + (mid - left) * t, y: spring - (spring - apex) * f });
  }
  const rightPts = [...pts].reverse().slice(1).map((p) => ({ x: 2 * mid - p.x, y: p.y }));
  const all = [...pts, ...rightPts];
  let d = `M${left} ${H} L${left} ${spring}`;
  for (let i = 1; i < all.length; i++) {
    const a = all[i - 1];
    const b = all[i];
    const r = (Math.hypot(b.x - a.x, b.y - a.y) / 2) * 1.08;
    d += ` A${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
  }
  d += ` L${right} ${H} Z`;
  return d;
}

function JharokhaArt() {
  const opening = jharokhaOpening(34, 326, 240, 58, 6);
  const lantern = (x: number) => (
    <g transform={`translate(${x} 0)`}>
      <line x1={0} y1={0} x2={0} y2={34} stroke="#8a6a3a" strokeWidth={1} />
      <circle cx={0} cy={58} r={22} fill="#ffd88a" opacity={0.25} />
      <path d="M-8 34 L8 34 L11 42 L-11 42 Z" fill="#a67c3d" />
      <rect x={-10} y={42} width={20} height={28} rx={3} fill="#ffe2a3" stroke="#a67c3d" strokeWidth={1.6} />
      <line x1={0} y1={42} x2={0} y2={70} stroke="#a67c3d" strokeWidth={0.8} />
      <path d="M-11 70 L11 70 L6 78 L-6 78 Z" fill="#a67c3d" />
      <ellipse cx={0} cy={58} rx={3} ry={6} fill="#f59f3a" />
    </g>
  );
  const cluster = (x: number, y: number, flip: number) => (
    <g transform={`translate(${x} ${y}) scale(${flip} 1)`}>
      <Leaf x={0} y={0} len={34} rot={-20} fill="#5f7d4e" />
      <Leaf x={0} y={6} len={30} rot={30} fill="#738f5f" />
      <Leaf x={-4} y={4} len={26} rot={80} fill="#5f7d4e" />
      <Rose x={10} y={-4} r={14} outer="#b8325a" inner="#e0708f" />
      <Rose x={-10} y={14} r={11} outer="#f4ece4" inner="#e3d2c4" />
      <Rose x={24} y={18} r={9} outer="#d9567a" inner="#f3a6ba" />
      <Rose x={-2} y={-22} r={8} outer="#f4ece4" inner="#e3d2c4" />
    </g>
  );
  return (
    <>
      <defs>
        <linearGradient id="jh-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf2e6" />
          <stop offset="0.55" stopColor="#f8e3cc" />
          <stop offset="0.75" stopColor="#f3c9a6" />
          <stop offset="1" stopColor="#e9b99a" />
        </linearGradient>
        <linearGradient id="jh-lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efc6a8" />
          <stop offset="1" stopColor="#d7ab93" />
        </linearGradient>
        <linearGradient id="jh-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6ece0" />
          <stop offset="1" stopColor="#eadccb" />
        </linearGradient>
      </defs>

      {/* Scene seen through the arch */}
      <rect width={W} height={H} fill="url(#jh-sky)" />
      <circle cx={246} cy={468} r={15} fill="#f7b27f" opacity={0.9} />
      <path d="M0 478 L40 458 L80 470 L130 446 L175 466 L220 452 L270 470 L320 456 L360 470 L360 492 L0 492 Z" fill="#d4b3ad" opacity={0.7} />
      <rect y={490} width={W} height={150} fill="url(#jh-lake)" />
      {[504, 516, 530, 548].map((y, i) => (
        <line key={y} x1={200 + i * 6} y1={y} x2={292 - i * 6} y2={y} stroke="#fff3e0" strokeOpacity={0.6} strokeWidth={1.2} />
      ))}
      {/* Palace silhouette */}
      <g fill="#ecdcc6" stroke="#d6bfa3" strokeWidth={0.6}>
        <rect x={210} y={448} width={110} height={44} />
        <rect x={232} y={430} width={36} height={18} />
        <path d="M232 430 Q250 408 268 430 Z" />
        <rect x={284} y={438} width={24} height={10} />
        <path d="M284 438 Q296 424 308 438 Z" />
        <rect x={214} y={440} width={14} height={8} />
        <path d="M214 440 Q221 430 228 440 Z" />
      </g>
      <g fill="#d6bfa3">
        {[220, 236, 252, 268, 284, 300].map((x) => (
          <rect key={x} x={x} y={462} width={6} height={10} rx={3} />
        ))}
      </g>
      {/* Boat */}
      <g transform="translate(96 520)">
        <path d="M-22 0 L22 0 L16 7 L-16 7 Z" fill="#8a5a3c" />
        <rect x={-14} y={-10} width={28} height={10} fill="#f0d9b8" />
        <path d="M-16 -10 L16 -10 L12 -15 L-12 -15 Z" fill="#c4904f" />
      </g>
      {/* Balcony railing */}
      <rect y={586} width={W} height={54} fill="#efe3d3" />
      <rect y={584} width={W} height={5} fill="#dcc7ad" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${12 + i * 30} 636 L${12 + i * 30} 606 Q${27 + i * 30} 594 ${42 + i * 30} 606 L${42 + i * 30} 636`} fill="none" stroke="#d6bfa3" strokeWidth={1.2} />
      ))}

      {/* Carved wall with the scalloped opening */}
      <path d={`M0 0 H${W} V${H} H0 Z ${opening}`} fill="url(#jh-wall)" fillRule="evenodd" />
      <path d={opening} fill="none" stroke="#b0813d" strokeWidth={3.2} />
      <path d={opening} fill="none" stroke="#e7c98f" strokeWidth={1} />
      <line x1={18} y1={240} x2={18} y2={H} stroke="#c9a46a" strokeWidth={1} />
      <line x1={342} y1={240} x2={342} y2={H} stroke="#c9a46a" strokeWidth={1} />
      <path d="M150 22 Q180 6 210 22" stroke="#b0813d" strokeWidth={1.2} fill="none" />
      <circle cx={180} cy={14} r={3} fill="#b0813d" />

      {lantern(58)}
      {lantern(302)}
      {cluster(22, 196, 1)}
      {cluster(338, 196, -1)}
      {cluster(26, 598, 1)}
      {cluster(334, 598, -1)}
    </>
  );
}

function PastelArt() {
  return (
    <>
      <rect width={W} height={H} fill="#f7f3ee" />
      <rect x={-40} y={-120} width={170} height={270} rx={85} fill="#c9d3be" />
      <circle cx={322} cy={40} r={74} fill="#f1d3cf" />
      <circle cx={262} cy={118} r={22} fill="#f4e3b5" />
      <circle cx={322} cy={40} r={92} fill="none" stroke="#c4a4a0" strokeWidth={0.8} />
      <circle cx={30} cy={612} r={86} fill="#dcd6ea" />
      <rect x={250} y={500} width={150} height={260} rx={75} fill="#ebc9c2" />
      <circle cx={92} cy={540} r={16} fill="#f4e3b5" />
      <rect x={-20} y={170} width={64} height={2} fill="#8a9a7b" />
      <rect x={316} y={470} width={64} height={2} fill="#c48a8f" />
      {[
        [300, 210],
        [52, 480],
        [196, 600],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 7} L${x + 2} ${y - 2} L${x + 7} ${y} L${x + 2} ${y + 2} L${x} ${y + 7} L${x - 2} ${y + 2} L${x - 7} ${y} L${x - 2} ${y - 2} Z`} fill="#b9a46a" />
      ))}
    </>
  );
}

function SeasideArt() {
  const bigCluster = (x: number, y: number, scale: number) => (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Leaf x={-10} y={0} len={36} rot={160} fill="#8aa88a" />
      <Leaf x={10} y={4} len={40} rot={20} fill="#9fba98" />
      <Leaf x={0} y={10} len={34} rot={100} fill="#7f9c80" />
      <Leaf x={20} y={-6} len={30} rot={-30} fill="#9fba98" />
      {[
        [-14, -4, 13, "#f6eee6", "#e8dbcf"],
        [6, -10, 16, "#f0b7b4", "#f8d6d2"],
        [26, 4, 12, "#e8999f", "#f3c0c2"],
        [-2, 12, 11, "#fbf6ef", "#eadfd2"],
        [-30, 8, 9, "#f0b7b4", "#f8d6d2"],
      ].map(([cx, cy, r, o, i], k) => (
        <Rose key={k} x={cx as number} y={cy as number} r={r as number} outer={o as string} inner={i as string} />
      ))}
      {Array.from({ length: 7 }, (_, k) => (
        <circle key={k} cx={40 + (k % 3) * 5} cy={-10 + k * 4} r={2.6} fill="#ffffff" stroke="#e6d9cc" strokeWidth={0.5} />
      ))}
    </g>
  );
  return (
    <>
      <defs>
        <linearGradient id="ss-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9d6e5" />
          <stop offset="0.6" stopColor="#e6f1f5" />
          <stop offset="1" stopColor="#f4f8f8" />
        </linearGradient>
        <linearGradient id="ss-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8dbccd" />
          <stop offset="1" stopColor="#c3dfe7" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#ss-sky)" />
      {[
        [80, 150, 1],
        [270, 230, 0.8],
        [180, 330, 0.6],
      ].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#ffffff" opacity={0.75}>
          <ellipse cx={0} cy={0} rx={40} ry={12} />
          <ellipse cx={-14} cy={-8} rx={18} ry={12} />
          <ellipse cx={10} cy={-12} rx={20} ry={14} />
        </g>
      ))}
      <path d="M0 400 Q50 384 100 394 Q150 380 200 396 L200 402 L0 402 Z" fill="#a9b9c3" />
      <rect y={400} width={W} height={78} fill="url(#ss-sea)" />
      {[418, 436, 456].map((y, i) => (
        <path key={y} d={`M${10 + i * 20} ${y} q15 -5 30 0 t30 0 t30 0 M${200 - i * 10} ${y + 6} q15 -5 30 0 t30 0`} stroke="#ffffff" strokeOpacity={0.7} strokeWidth={1.2} fill="none" />
      ))}
      <path d="M0 470 Q90 462 180 474 Q270 486 360 470 L360 640 L0 640 Z" fill="#f3e7d8" />
      <path d="M140 640 L170 486 L190 486 L220 640 Z" fill="#efdccb" />
      {[
        [150, 560], [205, 590], [176, 520], [230, 620], [130, 610], [190, 545],
      ].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={4} ry={2.4} fill="#efb7b6" transform={`rotate(${i * 30} ${x} ${y})`} />
      ))}

      {/* Arch posts and beam */}
      <rect x={44} y={66} width={10} height={500} fill="#d8c3a1" />
      <rect x={306} y={66} width={10} height={500} fill="#d8c3a1" />
      <rect x={30} y={60} width={300} height={10} rx={3} fill="#cdb592" />
      {/* Drapes */}
      <path d="M40 70 Q180 150 320 70 Z" fill="#fdf7ee" opacity={0.92} />
      <path d="M40 70 C 30 200, 90 300, 60 340 C 50 420, 70 500, 48 570 L 30 570 C 40 470, 20 300, 40 70 Z" fill="#fdf7ee" opacity={0.95} />
      <path d="M320 70 C 330 200, 270 300, 300 340 C 310 420, 290 500, 312 570 L 330 570 C 320 470, 340 300, 320 70 Z" fill="#fdf7ee" opacity={0.95} />
      <path d="M48 110 C 60 220, 70 300, 56 400" stroke="#ead9c3" strokeWidth={1} fill="none" />
      <path d="M312 110 C 300 220, 290 300, 304 400" stroke="#ead9c3" strokeWidth={1} fill="none" />

      {bigCluster(62, 70, 1.25)}
      {bigCluster(118, 62, 0.8)}
      {bigCluster(298, 72, 1.05)}
      {bigCluster(62, 338, 0.7)}
      {bigCluster(298, 338, 0.7)}
      {bigCluster(40, 570, 1.2)}
      {bigCluster(320, 570, 1.2)}
    </>
  );
}

function arcPath(cx: number, cy: number, r: number, from: number, to: number) {
  const a = (from * Math.PI) / 180;
  const b = (to * Math.PI) / 180;
  const x1 = cx + r * Math.cos(a);
  const y1 = cy + r * Math.sin(a);
  const x2 = cx + r * Math.cos(b);
  const y2 = cy + r * Math.sin(b);
  return `M${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

function NoirArt() {
  const gold = "#c9a96a";
  const fan = (cx: number, cy: number, up: boolean) => {
    const from = up ? 180 : 0;
    const to = up ? 360 : 180;
    return (
      <g stroke={gold} fill="none">
        {[44, 58, 72, 86].map((r, i) => (
          <path key={r} d={arcPath(cx, cy, r, from, to)} strokeWidth={i === 3 ? 1.2 : 0.7} />
        ))}
        {Array.from({ length: 13 }, (_, i) => {
          const ang = ((from + (i * 180) / 12) * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={cx + Math.cos(ang) * 20}
              y1={cy + Math.sin(ang) * 20}
              x2={cx + Math.cos(ang) * 86}
              y2={cy + Math.sin(ang) * 86}
              strokeWidth={0.5}
            />
          );
        })}
        <path d={arcPath(cx, cy, 20, from, to)} strokeWidth={1.2} />
      </g>
    );
  };
  const corner = (x: number, y: number, sx: number, sy: number) => (
    <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`} stroke={gold} fill="none" strokeWidth={0.8}>
      <path d="M0 40 L0 0 L40 0" />
      <path d="M8 30 L8 8 L30 8" />
      <path d="M16 20 L16 16 L20 16" />
      <path d="M0 0 L22 22" strokeWidth={0.5} />
    </g>
  );
  const dust: [number, number, number][] = [
    [60, 210, 1.2], [300, 230, 0.9], [84, 420, 1], [276, 450, 1.3], [180, 210, 0.7], [40, 330, 0.8], [322, 340, 0.8],
  ];
  return (
    <>
      <defs>
        <linearGradient id="nr-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a2725" />
          <stop offset="0.5" stopColor="#1f1d1c" />
          <stop offset="1" stopColor="#151413" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#nr-bg)" />
      <rect x={18} y={18} width={W - 36} height={H - 36} fill="none" stroke={gold} strokeWidth={0.9} />
      <rect x={25} y={25} width={W - 50} height={H - 50} fill="none" stroke={gold} strokeWidth={0.4} />
      {corner(34, 34, 1, 1)}
      {corner(W - 34, 34, -1, 1)}
      {corner(34, H - 34, 1, -1)}
      {corner(W - 34, H - 34, -1, -1)}
      {fan(180, 148, true)}
      {fan(180, 528, false)}
      <line x1={110} y1={148} x2={250} y2={148} stroke={gold} strokeWidth={0.8} />
      <line x1={110} y1={528} x2={250} y2={528} stroke={gold} strokeWidth={0.8} />
      {dust.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={gold} opacity={0.7} />
      ))}
    </>
  );
}

function StorybookArt() {
  const specks: [number, number, number][] = [
    [26, 40, 1.6], [48, 120, 1], [20, 300, 1.4], [332, 250, 1.2], [340, 420, 1.6], [316, 610, 1],
    [70, 610, 1.3], [300, 20, 1], [14, 470, 1], [345, 140, 1.4], [40, 200, 0.9], [330, 520, 0.9],
  ];
  const peony = (x: number, y: number, s: number, rot: number) => (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
      <Leaf x={-6} y={6} len={44} rot={150} fill="#6f8f5c" />
      <Leaf x={6} y={8} len={40} rot={60} fill="#88a571" />
      <Leaf x={4} y={-4} len={36} rot={-40} fill="#6f8f5c" />
      <Rose x={0} y={0} r={22} outer="#e8768a" inner="#f6b3be" />
      <Rose x={-26} y={-14} r={14} outer="#f4a27a" inner="#fbd0b4" />
      <Rose x={22} y={20} r={12} outer="#f7c6b3" inner="#fde6da" />
      <Rose x={-8} y={30} r={9} outer="#d9506b" inner="#f39aab" />
    </g>
  );
  return (
    <>
      <rect width={W} height={H} fill="#f6d7c3" />
      {specks.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r * 1.6} fill="#d4a24c" opacity={0.6} />
      ))}
      <rect x={38} y={52} width={284} height={556} rx={142} fill="#fff6ec" />
      <rect x={46} y={60} width={268} height={540} rx={134} fill="none" stroke="#e4c08a" strokeWidth={0.8} />

      {/* Illustrated chhatri pavilion */}
      <g stroke="#a7743e" strokeWidth={0.9}>
        <ellipse cx={180} cy={268} rx={92} ry={9} fill="#e9d7bd" stroke="none" />
        <rect x={104} y={246} width={152} height={14} fill="#ecd1ac" />
        <rect x={112} y={238} width={136} height={8} fill="#f3dfc2" />
        {[120, 158, 196, 234].map((x) => (
          <rect key={x} x={x - 4} y={176} width={8} height={62} fill="#f1d6ad" />
        ))}
        {[139, 177, 215].map((x) => (
          <path key={x} d={`M${x - 15} 238 L${x - 15} 196 Q${x} 178 ${x + 15} 196 L${x + 15} 238`} fill="#fbe9d2" />
        ))}
        <rect x={96} y={166} width={168} height={10} fill="#e7c08a" />
        <path d="M100 166 L260 166 L248 158 L112 158 Z" fill="#f1d6ad" />
        <path d="M128 158 Q128 100 180 92 Q232 100 232 158 Z" fill="#efc15e" />
        <path d="M150 158 Q150 112 180 104" fill="none" stroke="#fff1c9" strokeWidth={2} opacity={0.7} />
        <line x1={180} y1={92} x2={180} y2={74} />
        <circle cx={180} cy={72} r={3.5} fill="#efc15e" />
        <circle cx={180} cy={82} r={2.4} fill="#efc15e" />
      </g>
      {/* Garland along the slab */}
      {Array.from({ length: 11 }, (_, i) => (
        <circle key={i} cx={104 + i * 15.2} cy={178 + Math.sin((i / 10) * Math.PI) * 8} r={3.6} fill={i % 2 ? "#f08ba0" : "#fbd1a8"} />
      ))}
      {peony(102, 246, 0.6, 10)}
      {peony(258, 246, 0.6, -20)}
      {peony(324, 66, 1.1, 30)}
      {peony(36, 580, 1.15, 200)}
      {peony(330, 600, 0.6, -60)}
    </>
  );
}

const ART: Record<ArtKey, () => React.ReactElement> = {
  ivory: IvoryArt,
  blossom: BlossomArt,
  marigold: MarigoldArt,
  jharokha: JharokhaArt,
  pastel: PastelArt,
  seaside: SeasideArt,
  noir: NoirArt,
  storybook: StorybookArt,
};

export function TemplateArt({ art }: { art: ArtKey }) {
  const Art = ART[art];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <Art />
    </svg>
  );
}
