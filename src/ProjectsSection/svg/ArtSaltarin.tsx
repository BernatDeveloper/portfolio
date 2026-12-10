/* Arte de la tarjeta de Saltarín (viewBox 1000x500, ranura 2:1). */

function Hero({ id }: { id: string }) {
  // Origen: centro de los pies. Altura ≈ 66 unidades.
  return (
    <g id={id} className="sl-hero">
      <ellipse cx="0" cy="2" rx="26" ry="4" fill="#000" opacity=".25" />
      <path d="M-24 -26 C-44 -34 -58 -26 -72 -34 C-64 -20 -52 -14 -38 -14 C-52 -6 -62 2 -74 -2 C-52 6 -34 0 -24 -10Z" fill="#e03a78" stroke="#1b1226" strokeWidth="3" strokeLinejoin="round" />
      <rect x="-19" y="-12" width="14" height="12" rx="5" fill="#5b4468" stroke="#1b1226" strokeWidth="3" />
      <rect x="5" y="-12" width="14" height="12" rx="5" fill="#5b4468" stroke="#1b1226" strokeWidth="3" />
      <rect x="-24" y="-68" width="48" height="60" rx="22" fill="url(#sl-body)" stroke="#1b1226" strokeWidth="4" />
      <circle cx="-10" cy="-46" r="7" fill="#fff" /><circle cx="10" cy="-46" r="7" fill="#fff" />
      <circle cx="-9" cy="-45" r="3.6" fill="#3b2418" /><circle cx="11" cy="-45" r="3.6" fill="#3b2418" />
      <circle cx="-8" cy="-46.5" r="1.1" fill="#fff" /><circle cx="12" cy="-46.5" r="1.1" fill="#fff" />
      <ellipse cx="-17" cy="-34" rx="5" ry="3.4" fill="#ff8fa3" opacity=".7" />
      <ellipse cx="17" cy="-34" rx="5" ry="3.4" fill="#ff8fa3" opacity=".7" />
      <path d="M-6 -33 Q0 -23 6 -33Z" fill="#7a2a3c" stroke="#1b1226" strokeWidth="2" strokeLinejoin="round" />
      <rect x="-24" y="-26" width="48" height="10" fill="#ff4f8b" stroke="#1b1226" strokeWidth="3" />
    </g>
  );
}

function Defs({ prefix }: { prefix: string }) {
  return (
    <defs>
      <linearGradient id="sl-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff1dc" /><stop offset="1" stopColor="#efd3b0" />
      </linearGradient>
      <linearGradient id="sl-bg" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stopColor="#140d08" /><stop offset=".6" stopColor="#0d0805" /><stop offset="1" stopColor="#080604" />
      </linearGradient>
      <radialGradient id="sl-glow" cx=".62" cy=".38" r=".55">
        <stop offset="0" stopColor="#5a2a0c" stopOpacity=".85" /><stop offset="1" stopColor="#0c0805" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="sl-ember" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="var(--color-lava)" /><stop offset="1" stopColor="var(--color-gold)" />
      </linearGradient>
      <linearGradient id="sl-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ff9c62" /><stop offset="1" stopColor="#ffe3b5" />
      </linearGradient>
      <linearGradient id="sl-trail" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ff4f8b" stopOpacity="0" /><stop offset="1" stopColor="#ff4f8b" stopOpacity=".9" />
      </linearGradient>
      <style>{`
        .${prefix}-hero{transition:transform .55s cubic-bezier(.34,1.56,.64,1)}
        .pc:hover .${prefix}-hero{transform:translate(18px,-16px)}
        .${prefix}-coin{transition:transform .5s ease}
        .pc:hover .${prefix}-coin{transform:translateY(-6px)}
        .${prefix}-flow{animation:${prefix}flow 1.4s linear infinite;animation-play-state:paused}
        .pc:hover .${prefix}-flow,.pc:focus-within .${prefix}-flow{animation-play-state:running}
        @keyframes ${prefix}flow{to{stroke-dashoffset:-28}}
      `}</style>
    </defs>
  );
}

/* C — emblema: trayectoria de salto y dash con la paleta de brasas */
export function ArtSaltarin() {
  const plat = (x: number, y: number, w: number) => (
    <g key={x}>
      <rect x={x} y={y} width={w} height="18" rx="4" fill="#1d140e" stroke="url(#sl-ember)" strokeWidth="2.5" />
      <rect x={x + 6} y={y + 3} width={w - 12} height="3" rx="1.5" fill="url(#sl-ember)" opacity=".9" />
    </g>
  );
  const star = (x: number, y: number, s: number) => <path key={x + y} d={`M${x} ${y - s} L${x + s * .28} ${y - s * .28} L${x + s} ${y} L${x + s * .28} ${y + s * .28} L${x} ${y + s} L${x - s * .28} ${y + s * .28} L${x - s} ${y} L${x - s * .28} ${y - s * .28}Z`} fill="#ffd27a" opacity=".85" />;
  return (
    <svg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <Defs prefix="c" />
      <rect width="1000" height="500" fill="url(#sl-bg)" /><rect width="1000" height="500" fill="url(#sl-glow)" />
      {plat(450, 318, 120)}{plat(650, 240, 120)}{plat(840, 164, 120)}
      <g fill="none" stroke="url(#sl-ember)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="7 7" className="c-flow">
        <path d="M530 312 Q600 150 700 232" /><path d="M730 234 Q800 76 880 156" />
      </g>
      <g className="c-coin" fill="#ffc533" stroke="#b87a10" strokeWidth="2">
        <ellipse cx="770" cy="132" rx="7" ry="10" /><ellipse cx="806" cy="104" rx="7" ry="10" /><ellipse cx="842" cy="112" rx="7" ry="10" />
      </g>
      <g opacity=".2"><g transform="translate(570 224) scale(.82)"><Hero id="c-g2" /></g></g>
      <g opacity=".38"><g transform="translate(596 214) scale(.82)"><Hero id="c-g1" /></g></g>
      <g transform="translate(626 204) scale(.82)"><Hero id="c-hero" /></g>
      {star(500, 120, 12)}{star(930, 330, 9)}{star(640, 80, 8)}{star(480, 250, 7)}
    </svg>
  );
}
