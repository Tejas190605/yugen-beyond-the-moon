const REAR_WINDOWS = [78, 150, 222, 294, 366];
const FRONT_WINDOWS = [536, 608, 860, 932];

export function Train() {
  return (
    <svg className="train-svg" viewBox="0 0 1400 420" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <linearGradient id="trainBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a3d6e" />
          <stop offset="42%" stopColor="#162038" />
          <stop offset="100%" stopColor="#0c1428" />
        </linearGradient>
        <linearGradient id="trainWin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe6bf" />
          <stop offset="100%" stopColor="#e08a3c" />
        </linearGradient>
        <radialGradient id="headlamp" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8e4" />
          <stop offset="35%" stopColor="#f4b860" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#f4b860" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse className="steam" cx="1168" cy="78" rx="48" ry="16" fill="white" />
      <ellipse className="steam steam-b" cx="1236" cy="52" rx="28" ry="12" fill="white" />

      <rect x="70" y="312" width="1220" height="14" rx="4" fill="#140e0c" />

      <rect x="48" y="156" width="430" height="168" rx="18" fill="url(#trainBody)" />
      <rect x="498" y="156" width="500" height="168" rx="18" fill="url(#trainBody)" />
      <path d="M70 196h390M520 196h250M800 196h170" stroke="#e2c27a" strokeWidth="3" />

      {REAR_WINDOWS.map((x) => (
        <path
          key={x}
          d={`M${x} 250v-28c0-16 12-26 26-26s26 10 26 26v28z`}
          fill="url(#trainWin)"
        />
      ))}
      {FRONT_WINDOWS.map((x) => (
        <path
          key={x}
          d={`M${x} 250v-28c0-16 12-26 26-26s26 10 26 26v28z`}
          fill="url(#trainWin)"
        />
      ))}

      <rect x="692" y="176" width="92" height="146" rx="6" fill="#3a2418" stroke="#e6c98a" strokeWidth="3" />
      <rect x="706" y="190" width="64" height="46" rx="3" fill="url(#trainWin)" />
      <path d="M738 190v46M706 214h64" stroke="#e6c98a" strokeWidth="1.4" />

      <path d="M1010 188h250l70 62v74h-320z" fill="url(#trainBody)" />
      <path d="M1040 214h200" stroke="#e2c27a" strokeWidth="3" />
      <path d="M1088 248v-24c0-14 10-22 20-22s20 8 20 22v24z" fill="url(#trainWin)" />
      <path d="M1160 248v-24c0-14 10-22 20-22s20 8 20 22v24z" fill="url(#trainWin)" />
      <rect x="1064" y="132" width="18" height="56" fill="#1a120e" />
      <rect x="1048" y="118" width="50" height="16" rx="3" fill="#241810" />
      <path d="M1264 230c18 8 34 28 28 48" stroke="#d7c49a" strokeWidth="2" fill="none" />
      <circle cx="1324" cy="268" r="58" fill="url(#headlamp)" />
      <circle cx="1324" cy="268" r="12" fill="#fff6dd" />

      {[150, 280, 390, 600, 900, 1120, 1268].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="338" r="26" fill="#120e0c" />
          <circle cx={cx} cy="338" r="11" fill="#d7b56a" />
          <circle cx={cx} cy="338" r="3" fill="#2a2118" />
        </g>
      ))}
    </svg>
  );
}
