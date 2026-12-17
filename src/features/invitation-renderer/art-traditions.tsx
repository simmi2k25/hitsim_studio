/**
 * Original, code-drawn artwork for the tradition collection
 * (Kumkum Patrika, Noor Nikah, Phulkari, Kanjivaram, Chapel Vows, Taaron Ki Raat).
 * Canvas: 360 × 640 (9:16), same as art.tsx. No third-party artwork.
 */

const W = 360;
const H = 640;

function Leaf({ x, y, len, rot, fill, stroke }: { x: number; y: number; len: number; rot: number; fill: string; stroke?: string }) {
  return (
    <path
      d={`M0 0 Q ${len * 0.5} ${-len * 0.32} ${len} 0 Q ${len * 0.5} ${len * 0.32} 0 0 Z`}
      fill={fill}
      stroke={stroke}
      strokeWidth={stroke ? 0.6 : 0}
      transform={`translate(${x} ${y}) rotate(${rot})`}
    />
  );
}

/** Small deterministic random generator so artwork is identical on server and client. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/* ------------------------------ Kumkum Patrika ------------------------------ */

function Paisley({ x, y, s, rot, color }: { x: number; y: number; s: number; rot: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill="none" stroke={color} strokeWidth={1.1}>
      <path d="M0 0 C 16 -2 26 -18 16 -34 C 9 -45 -8 -42 -12 -30 C -16 -18 -7 -9 0 0 Z" />
      <path d="M1 -8 C 10 -10 15 -20 9 -28 C 5 -33 -3 -32 -5 -26" />
      <circle cx={2} cy={-24} r={3.2} fill={color} stroke="none" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={-15 + i * 1.5} cy={-30 + i * 6} r={0.9} fill={color} stroke="none" />
      ))}
    </g>
  );
}

function KumkumArt() {
  const gold = "#e0b660";
  const diya = (x: number, y: number, s: number) => (
    <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={0} cy={-16} r={9} fill="#ffcf6b" opacity={0.25} />
      <path d="M0 -26 C 4 -20 4 -14 0 -11 C -4 -14 -4 -20 0 -26 Z" fill="#ffd36e" />
      <path d="M0 -22 C 2 -18 2 -15 0 -13 C -2 -15 -2 -18 0 -22 Z" fill="#fff4cf" />
      <path d="M-16 -9 Q0 10 16 -9 Z" fill={gold} />
      <path d="M-16 -9 L16 -9" stroke="#f6d98f" strokeWidth={1.2} />
    </g>
  );
  return (
    <>
      <defs>
        <radialGradient id="kk-bg" cx="50%" cy="45%" r="75%">
          <stop offset="0" stopColor="#a8261f" />
          <stop offset="0.65" stopColor="#8a1717" />
          <stop offset="1" stopColor="#6a0f12" />
        </radialGradient>
        <pattern id="kk-dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <path d="M11 8 L13 11 L11 14 L9 11 Z" fill={gold} opacity="0.18" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#kk-bg)" />
      <rect width={W} height={H} fill="url(#kk-dots)" />
      <rect x={13} y={13} width={W - 26} height={H - 26} fill="none" stroke={gold} strokeWidth={1.6} />
      <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={gold} strokeWidth={0.6} />
      <Paisley x={44} y={64} s={0.9} rot={-35} color={gold} />
      <Paisley x={316} y={64} s={0.9} rot={35} color={gold} />
      <Paisley x={44} y={588} s={0.9} rot={-145} color={gold} />
      <Paisley x={316} y={588} s={0.9} rot={145} color={gold} />

      {/* Kalash with mango leaves and coconut */}
      <g transform="translate(180 0)">
        <circle cx={0} cy={110} r={58} fill="#f7c46a" opacity={0.12} />
        {[-62, -36, -12, 12, 36, 62].map((a, i) => (
          <Leaf key={i} x={0} y={92} len={44} rot={-90 + a} fill={i % 2 ? "#3f7d3c" : "#2f6a33"} stroke="#c9a24f" />
        ))}
        <circle cx={0} cy={80} r={15} fill="#8a5a2b" />
        <path d="M-6 68 Q0 54 6 68" fill="#6e8f3a" />
        <rect x={-22} y={92} width={44} height={8} rx={3} fill={gold} />
        <path d="M-16 100 L16 100 L20 108 L-20 108 Z" fill="#d6a447" />
        <path d="M-20 108 C -46 120 -44 158 -18 164 L18 164 C 44 158 46 120 20 108 Z" fill={gold} />
        <path d="M-30 128 Q0 138 30 128" stroke="#a8261f" strokeWidth={2} fill="none" />
        <circle cx={0} cy={146} r={5} fill="#a8261f" />
        <path d="M-18 164 L18 164 L12 172 L-12 172 Z" fill="#c9923a" />
      </g>
      <g stroke={gold} strokeWidth={0.8}>
        <line x1={100} y1={186} x2={160} y2={186} />
        <line x1={200} y1={186} x2={260} y2={186} />
      </g>
      <path d="M180 181 L185 186 L180 191 L175 186 Z" fill={gold} />

      {/* Diyas along the bottom */}
      <g stroke={gold} strokeWidth={0.8}>
        <line x1={60} y1={556} x2={300} y2={556} />
      </g>
      {[110, 145, 180, 215, 250].map((x, i) => diya(x, 590, i === 2 ? 1.1 : 0.8))}
    </>
  );
}

/* -------------------------------- Noor Nikah -------------------------------- */

function NikahArt() {
  const gold = "#d8b56d";
  const arch = (l: number, r: number, spring: number, apex: number) => {
    const m = (l + r) / 2;
    return `M${l} ${H} L${l} ${spring} C${l} ${spring - 90} ${m - 50} ${apex + 40} ${m} ${apex} C${m + 50} ${apex + 40} ${r} ${spring - 90} ${r} ${spring} L${r} ${H} Z`;
  };
  const outer = arch(36, 324, 250, 64);
  const inner = arch(46, 314, 254, 78);
  const lantern = (x: number, len: number) => (
    <g transform={`translate(${x} 0)`}>
      <line x1={0} y1={0} x2={0} y2={len} stroke={gold} strokeWidth={0.8} />
      <circle cx={0} cy={len + 24} r={20} fill="#ffd27a" opacity={0.18} />
      <path d={`M-6 ${len} L6 ${len} L9 ${len + 6} L-9 ${len + 6} Z`} fill={gold} />
      <path d={`M-9 ${len + 6} L9 ${len + 6} L12 ${len + 26} L0 ${len + 40} L-12 ${len + 26} Z`} fill="#ffdf9a" stroke={gold} strokeWidth={1.4} />
      <path d={`M0 ${len + 6} L0 ${len + 40} M-11 ${len + 22} L11 ${len + 22}`} stroke={gold} strokeWidth={0.7} />
      <line x1={0} y1={len + 40} x2={0} y2={len + 48} stroke={gold} strokeWidth={1} />
      <circle cx={0} cy={len + 50} r={2} fill={gold} />
    </g>
  );
  const rnd = seeded(7);
  const stars = Array.from({ length: 14 }, () => [90 + rnd() * 180, 110 + rnd() * 110, 0.5 + rnd() * 1.1]);
  return (
    <>
      <defs>
        <linearGradient id="nk-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d3a31" />
          <stop offset="1" stopColor="#082822" />
        </linearGradient>
        <linearGradient id="nk-in" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14503f" />
          <stop offset="1" stopColor="#0f4134" />
        </linearGradient>
        <pattern id="nk-jaali" width="26" height="26" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={gold} strokeWidth="0.7" opacity="0.4">
            <rect x="7" y="7" width="12" height="12" />
            <rect x="7" y="7" width="12" height="12" transform="rotate(45 13 13)" />
            <circle cx="13" cy="13" r="2" />
          </g>
        </pattern>
        <mask id="nk-moon">
          <circle cx={180} cy={128} r={15} fill="#fff" />
          <circle cx={186} cy={123} r={13} fill="#000" />
        </mask>
      </defs>
      <rect width={W} height={H} fill="url(#nk-bg)" />
      <path d={`M0 0 H${W} V${H} H0 Z ${outer}`} fill="url(#nk-jaali)" fillRule="evenodd" />
      <path d={inner} fill="url(#nk-in)" />
      <path d={outer} fill="none" stroke={gold} strokeWidth={2.4} />
      <path d={inner} fill="none" stroke={gold} strokeWidth={0.8} />
      <circle cx={180} cy={52} r={4} fill={gold} />
      <path d="M180 36 L180 48" stroke={gold} strokeWidth={1.2} />

      <rect x={160} y={108} width={40} height={40} fill={gold} mask="url(#nk-moon)" />
      {stars.map(([x, y, r], i) => (
        <path
          key={i}
          d={`M${x} ${y - r * 3} L${x + r} ${y - r} L${x + r * 3} ${y} L${x + r} ${y + r} L${x} ${y + r * 3} L${x - r} ${y + r} L${x - r * 3} ${y} L${x - r} ${y - r} Z`}
          fill="#f6e7b8"
          opacity={0.8}
        />
      ))}
      {lantern(96, 150)}
      {lantern(264, 150)}

      {/* Arcade along the base */}
      <g fill="none" stroke={gold} strokeWidth={0.9} opacity={0.85}>
        <line x1={46} y1={572} x2={314} y2={572} />
        {Array.from({ length: 8 }, (_, i) => {
          const x = 52 + i * 32;
          return <path key={i} d={`M${x} 600 L${x} 584 Q${x + 13} 568 ${x + 26} 584 L${x + 26} 600`} />;
        })}
        <line x1={46} y1={604} x2={314} y2={604} />
      </g>
    </>
  );
}

/* --------------------------------- Phulkari --------------------------------- */

function PhulkariBand({ y, flip }: { y: number; flip: boolean }) {
  const motif = (x: number, my: number, s: number, k: string) => (
    <g key={k} transform={`translate(${x} ${my}) scale(${s})`}>
      <path d="M0 -16 L16 0 L0 16 L-16 0 Z" fill="#e0457b" />
      <path d="M0 -11 L11 0 L0 11 L-11 0 Z" fill="#f39b2e" />
      <path d="M0 -6 L6 0 L0 6 L-6 0 Z" fill="#f8d24a" />
      <circle r={1.8} fill="#2f8f5b" />
      {[0, 90, 180, 270].map((a) => (
        <path key={a} d="M0 -17 L2 -22 L0 -27 L-2 -22 Z" fill="#f8d24a" transform={`rotate(${a})`} />
      ))}
    </g>
  );
  const h = 124;
  return (
    <g transform={flip ? `translate(0 ${y + h}) scale(1 -1)` : `translate(0 ${y})`}>
      <rect width={W} height={h} fill="#8f1d2c" />
      {Array.from({ length: 8 }, (_, i) => motif(22 + i * 46, 40, 1, `a${i}`))}
      {Array.from({ length: 7 }, (_, i) => motif(45 + i * 46, 84, 0.7, `b${i}`))}
      {/* Stitched edges */}
      <line x1={0} y1={8} x2={W} y2={8} stroke="#f8d24a" strokeWidth={1.4} strokeDasharray="5 3" />
      <line x1={0} y1={h - 10} x2={W} y2={h - 10} stroke="#f8d24a" strokeWidth={1.4} strokeDasharray="5 3" />
      <path
        d={`M0 ${h} ${Array.from({ length: 30 }, (_, i) => `L${i * 12 + 6} ${h + 7} L${i * 12 + 12} ${h}`).join(" ")}`}
        fill="#8f1d2c"
      />
    </g>
  );
}

function PhulkariArt() {
  return (
    <>
      <rect width={W} height={H} fill="#fdf2e0" />
      <PhulkariBand y={0} flip={false} />
      <PhulkariBand y={H - 124} flip />
      <g stroke="#c2185b" strokeWidth={1} strokeDasharray="4 4" opacity={0.6}>
        <line x1={18} y1={140} x2={18} y2={500} />
        <line x1={342} y1={140} x2={342} y2={500} />
      </g>
    </>
  );
}

/* -------------------------------- Kanjivaram -------------------------------- */

function KanjivaramArt() {
  const maroon = "#7a1531";
  const zari = "#d4a640";
  const band = (flip: boolean) => (
    <g transform={flip ? `translate(0 ${H}) scale(1 -1)` : undefined}>
      <rect width={W} height={70} fill={maroon} />
      {Array.from({ length: 18 }, (_, i) => (
        <path key={i} d={`M${10 + i * 20} 30 L${15 + i * 20} 25 L${20 + i * 20} 30 L${15 + i * 20} 35 Z`} fill={zari} />
      ))}
      <line x1={0} y1={14} x2={W} y2={14} stroke={zari} strokeWidth={1} />
      <line x1={0} y1={46} x2={W} y2={46} stroke={zari} strokeWidth={1} />
      <rect y={56} width={W} height={4} fill={zari} />
      <rect y={63} width={W} height={1.5} fill={zari} />
      {/* Temple spikes woven into the body */}
      {Array.from({ length: 18 }, (_, i) => (
        <g key={i}>
          <path d={`M${i * 20} 70 L${i * 20 + 20} 70 L${i * 20 + 10} 92 Z`} fill={maroon} />
          <path d={`M${i * 20 + 5} 70 L${i * 20 + 15} 70 L${i * 20 + 10} 81 Z`} fill={zari} />
        </g>
      ))}
    </g>
  );
  const jasmine = (x: number) => (
    <g>
      <line x1={x} y1={92} x2={x} y2={196} stroke="#5f7a45" strokeWidth={0.8} />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} transform={`translate(${x} ${98 + i * 10})`}>
          <circle r={3.6} fill="#fffdf6" stroke="#e6dcc4" strokeWidth={0.6} />
          <circle r={1} fill="#f2d98a" />
        </g>
      ))}
      <path d={`M${x - 7} 206 Q${x - 7} 196 ${x} 196 Q${x + 7} 196 ${x + 7} 206 Z`} fill={zari} />
      <circle cx={x} cy={208} r={2} fill="#a87d26" />
    </g>
  );
  return (
    <>
      <defs>
        <linearGradient id="kj-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fdf6e4" />
          <stop offset="0.5" stopColor="#f8ecd0" />
          <stop offset="1" stopColor="#fbf3df" />
        </linearGradient>
        <pattern id="kj-kolam" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="1" fill="#b8892f" opacity="0.28" />
          <path d="M9 3 Q15 9 9 15 Q3 9 9 3 Z" fill="none" stroke="#b8892f" strokeWidth="0.4" opacity="0.18" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#kj-bg)" />
      <rect x={24} y={100} width={W - 48} height={H - 200} fill="url(#kj-kolam)" />
      {band(false)}
      {band(true)}
      <rect x={8} y={70} width={3} height={H - 140} fill={maroon} />
      <rect x={W - 11} y={70} width={3} height={H - 140} fill={maroon} />
      <rect x={13} y={70} width={1} height={H - 140} fill={zari} />
      <rect x={W - 14} y={70} width={1} height={H - 140} fill={zari} />
      {jasmine(38)}
      {jasmine(W - 38)}
    </>
  );
}

/* -------------------------------- Chapel Vows ------------------------------- */

function ChapelArt() {
  const gold = "#b8a56a";
  const lead = "#8f8a7a";
  const panes = ["#c9d6e3", "#ead1cb", "#dfe6cf", "#f0e4c4"];
  const cx = 180;
  const cy = 126;
  const branch = (flip: boolean) => (
    <g transform={flip ? `translate(${W} 0) scale(-1 1)` : undefined}>
      <path d="M60 612 C 110 600, 150 588, 196 560" stroke="#7d8a68" strokeWidth={1.6} fill="none" />
      {Array.from({ length: 9 }, (_, i) => {
        const t = i / 8;
        const x = 66 + t * 124;
        const y = 610 - t * 46 - Math.sin(t * Math.PI) * 6;
        return (
          <g key={i}>
            <Leaf x={x} y={y} len={20} rot={-70 - i * 3} fill={i % 2 ? "#97a67f" : "#aab894"} />
            <Leaf x={x + 4} y={y + 1} len={18} rot={30 - i * 2} fill={i % 2 ? "#aab894" : "#8f9f78"} />
          </g>
        );
      })}
      {[
        [100, 600],
        [150, 586],
      ].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y + 8} rx={3} ry={4} fill="#5d6b4a" />
      ))}
    </g>
  );
  return (
    <>
      <defs>
        <linearGradient id="ch-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbfaf5" />
          <stop offset="1" stopColor="#eef0e6" />
        </linearGradient>
        <radialGradient id="ch-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff8e1" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff8e1" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#ch-bg)" />
      <path
        d={`M28 ${H - 22} L28 230 C28 120 120 60 180 26 C240 60 332 120 332 230 L332 ${H - 22} Z`}
        fill="none"
        stroke={gold}
        strokeWidth={1.2}
      />
      <path
        d={`M36 ${H - 30} L36 233 C36 128 124 70 180 38 C236 70 324 128 324 233 L324 ${H - 30} Z`}
        fill="none"
        stroke={gold}
        strokeWidth={0.5}
      />
      <circle cx={cx} cy={cy} r={86} fill="url(#ch-glow)" />
      {/* Rose window */}
      <g stroke={lead} strokeWidth={0.8}>
        <circle cx={cx} cy={cy} r={64} fill="#f7f1e2" />
        {Array.from({ length: 12 }, (_, i) => (
          <ellipse key={`o${i}`} cx={cx} cy={cy - 44} rx={11} ry={18} fill={panes[i % 4]} transform={`rotate(${i * 30} ${cx} ${cy})`} />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <ellipse key={`i${i}`} cx={cx} cy={cy - 22} rx={7} ry={11} fill={panes[(i + 2) % 4]} transform={`rotate(${i * 45 + 22.5} ${cx} ${cy})`} />
        ))}
        <circle cx={cx} cy={cy} r={11} fill="#f0e4c4" />
      </g>
      <path d={`M${cx} ${cy - 7} L${cx} ${cy + 7} M${cx - 5} ${cy - 2} L${cx + 5} ${cy - 2}`} stroke={gold} strokeWidth={1.6} />
      <circle cx={cx} cy={cy} r={64} fill="none" stroke={gold} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={69} fill="none" stroke={gold} strokeWidth={0.6} />
      {branch(false)}
      {branch(true)}
    </>
  );
}

/* ------------------------------ Taaron Ki Raat ------------------------------ */

function TaareArt() {
  const rnd = seeded(42);
  const stars = Array.from({ length: 90 }, () => [rnd() * W, rnd() * 520, 0.4 + rnd() * 1.2, 0.35 + rnd() * 0.6]).filter(
    // keep the wording clear: only a few faint stars behind the text block
    ([x, y, , o]) => !(x > 40 && x < 320 && y > 185 && y < 505) || o < 0.5,
  );
  const string = (y0: number, sag: number, n: number, key: string) => {
    const pts = Array.from({ length: n }, (_, i) => {
      const t = (i + 0.5) / n;
      const x = -10 + t * 380;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag) + t * t * y0;
      return [x, y];
    });
    return (
      <g key={key}>
        <path d={`M-10 ${y0} Q180 ${y0 + sag} 370 ${y0}`} stroke="#3c3566" strokeWidth={1} fill="none" />
        {pts.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y + 4} r={7} fill="#ffd27a" opacity={0.22} />
            <circle cx={x} cy={y + 4} r={2.8} fill={i % 3 === 1 ? "#ffe9b0" : "#ffcf6b"} />
          </g>
        ))}
      </g>
    );
  };
  return (
    <>
      <defs>
        <linearGradient id="tr-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0e1433" />
          <stop offset="0.6" stopColor="#1e1a4a" />
          <stop offset="1" stopColor="#38285c" />
        </linearGradient>
        <mask id="tr-moon">
          <circle cx={296} cy={168} r={18} fill="#fff" />
          <circle cx={304} cy={162} r={16} fill="#000" />
        </mask>
      </defs>
      <rect width={W} height={H} fill="url(#tr-bg)" />
      {stars.map(([x, y, r, o], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#fff6dc" opacity={o} />
      ))}
      <circle cx={296} cy={168} r={26} fill="#f6e7b8" opacity={0.05} />
      <rect x={270} y={140} width={50} height={50} fill="#f6e7b8" mask="url(#tr-moon)" />
      {string(18, 70, 13, "a")}
      {string(-6, 120, 15, "b")}

      {/* Haveli skyline */}
      <g fill="#0b0f27">
        <path d="M0 560 L0 540 L30 540 L30 520 L52 520 L52 540 L80 540 L80 548 L104 548 L104 512 Q122 488 140 512 L140 548 L160 548 L160 530 L176 530 L176 498 Q196 462 216 498 L216 530 L232 530 L232 548 L250 548 L250 516 Q266 496 282 516 L282 548 L300 548 L300 528 L330 528 L330 540 L360 540 L360 640 L0 640 Z" />
        <rect x={192} y={452} width={8} height={14} />
        <path d="M196 440 L200 452 L192 452 Z" />
      </g>
      <g fill="#f7c873">
        {[
          [36, 550], [60, 552], [112, 560], [128, 560], [186, 540], [206, 540], [186, 562], [206, 562],
          [258, 560], [272, 560], [308, 548], [320, 548], [14, 580], [92, 584], [236, 584], [344, 576],
        ].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width={5} height={8} rx={2.5} opacity={i % 4 === 0 ? 0.55 : 0.9} />
        ))}
      </g>
    </>
  );
}

export const TRADITION_ART = {
  kumkum: KumkumArt,
  nikah: NikahArt,
  phulkari: PhulkariArt,
  kanjivaram: KanjivaramArt,
  chapel: ChapelArt,
  taare: TaareArt,
};
