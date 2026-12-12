// Four original glossy "clay" props (SVG): headset, bank card, padlock, phone handset.
const G = ({ id, a, b }: { id: string; a: string; b: string }) => (
  <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
);

export function HeadsetProp() {
  return (
    <svg viewBox="0 0 220 200" className="h-auto w-full" aria-hidden>
      <defs><G id="hb" a="#c48bf5" b="#6a12b8" /><G id="hc" a="#f39bd6" b="#8814d6" /></defs>
      <ellipse cx="110" cy="188" rx="80" ry="9" fill="#360d58" opacity=".18" />
      <path d="M40 112V96a70 70 0 0 1 140 0v16" fill="none" stroke="url(#hb)" strokeWidth="16" strokeLinecap="round" />
      <path d="M52 86a58 58 0 0 1 40-44" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="5" strokeLinecap="round" />
      <rect x="22" y="100" width="42" height="66" rx="18" fill="url(#hc)" />
      <rect x="156" y="100" width="42" height="66" rx="18" fill="url(#hc)" />
      <rect x="28" y="108" width="12" height="40" rx="6" fill="#fff" opacity=".4" />
      <path d="M58 158c10 22 40 24 60 20" fill="none" stroke="#6a12b8" strokeWidth="7" strokeLinecap="round" />
      <rect x="112" y="168" width="26" height="16" rx="8" fill="#1a0a2a" />
    </svg>
  );
}

export function CardProp() {
  return (
    <svg viewBox="0 0 220 160" className="h-auto w-full" aria-hidden>
      <defs><G id="cd" a="#b46cf2" b="#4b0d7f" /><G id="cp" a="#f5d58a" b="#c99a3a" /></defs>
      <ellipse cx="110" cy="148" rx="88" ry="8" fill="#360d58" opacity=".18" />
      <g transform="rotate(-8 110 80)">
        <rect x="22" y="24" width="176" height="110" rx="16" fill="url(#cd)" />
        <rect x="22" y="44" width="176" height="20" fill="#1a0a2a" opacity=".55" />
        <rect x="38" y="78" width="34" height="26" rx="6" fill="url(#cp)" />
        <rect x="90" y="84" width="88" height="8" rx="4" fill="#fff" opacity=".55" />
        <rect x="90" y="100" width="56" height="8" rx="4" fill="#fff" opacity=".35" />
        <rect x="30" y="30" width="80" height="8" rx="4" fill="#fff" opacity=".35" />
      </g>
    </svg>
  );
}

export function LockProp() {
  return (
    <svg viewBox="0 0 180 200" className="h-auto w-full" aria-hidden>
      <defs><G id="lb" a="#c48bf5" b="#6a12b8" /></defs>
      <ellipse cx="92" cy="188" rx="64" ry="8" fill="#360d58" opacity=".18" />
      <path d="M50 88V64a40 40 0 0 1 80 0v24" fill="none" stroke="#8f6bb3" strokeWidth="18" strokeLinecap="round" />
      <path d="M50 88V64a40 40 0 0 1 80 0v24" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="5" strokeLinecap="round" transform="translate(-4 -3)" />
      <rect x="24" y="84" width="132" height="98" rx="26" fill="url(#lb)" />
      <rect x="34" y="92" width="50" height="16" rx="8" fill="#fff" opacity=".35" />
      <circle cx="90" cy="128" r="12" fill="#1a0a2a" /><rect x="85" y="132" width="10" height="24" rx="5" fill="#1a0a2a" />
    </svg>
  );
}

export function HandsetProp() {
  return (
    <svg viewBox="0 0 200 200" className="h-auto w-full" aria-hidden>
      <defs><G id="hs" a="#f39bd6" b="#8814d6" /></defs>
      <ellipse cx="104" cy="188" rx="70" ry="8" fill="#360d58" opacity=".18" />
      <path d="M58 22c10-6 22-2 28 8l14 26c5 10 2 21-7 27l-12 8c8 22 24 40 44 52l9-11c7-8 19-10 28-4l25 16c10 7 12 20 5 30l-9 13c-9 12-25 17-40 11C82 156 44 112 30 60c-4-15 2-30 14-38z" fill="url(#hs)" />
      <path d="M52 34c6-4 14-3 18 4" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="6" strokeLinecap="round" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${128 + i * 14} ${44 - i * 4}a${30 + i * 16} ${30 + i * 16} 0 0 1 ${26 + i * 10} ${26 + i * 12}`} fill="none" stroke="#8814d6" strokeWidth="6" strokeLinecap="round" opacity={0.9 - i * 0.25} />)}
    </svg>
  );
}
