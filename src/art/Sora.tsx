type FigureProps = {
  className?: string;
};

export function StandingSora({ className }: FigureProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 460"
      aria-hidden="true"
    >
      <ellipse className="lantern-glow" cx="158" cy="248" rx="34" ry="42" fill="#f4b860" opacity="0.45" />
      <path
        d="M86 36c-22 2-36 22-34 44 2 18 8 28 8 46 0 8-14 12-22 8-6-18-2-48 12-70 16-24 36-32 36-28z"
        fill="#241c22"
      />
      <path
        d="M70 118c-22 10-32 36-28 72l6 78c2 36 6 70 10 96 18 10 36 12 52 6 10-28 14-70 16-112 4-36 2-62-6-86-14-16-32-28-50-54z"
        fill="#1c3b4a"
      />
      <path d="M78 150c10 24 12 48 8 86" stroke="#efe4da" strokeWidth="2" fill="none" opacity="0.35" />
      <path
        d="M74 108c22 6 46 4 58 18-8 16-6 32 2 46-18-4-34 0-48 10 0-24-4-46-12-74z"
        fill="#e8d4d1"
      />
      <path
        d="M118 168c18 2 30 16 28 34-6 14-22 20-36 14 2-18 2-32 8-48z"
        fill="#7a4a32"
      />
      <circle cx="124" cy="186" r="3.2" fill="#e6c36a" />
      <ellipse cx="104" cy="78" rx="18" ry="22" fill="#e6c4ae" />
      <path
        d="M78 58c8-28 46-32 58-8 2 8-6 16-12 12-10-8-24-6-32 4-8 8-16 4-14-8z"
        fill="#2a2228"
      />
      <path d="M86 48l16-10" stroke="#e6c36a" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M112 78c5 1 9 3 10 5" stroke="#3a2a24" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <circle cx="96" cy="168" r="2.2" fill="#c6a15a" />
      <circle cx="96" cy="192" r="2.2" fill="#c6a15a" />
      <circle cx="96" cy="216" r="2.2" fill="#c6a15a" />
      <path d="M72 360h34l6 18H68z" fill="#241810" />
      <path d="M108 362h32l8 16h-36z" fill="#241810" />
      <path
        d="M124 150c22 18 32 34 30 58"
        stroke="#1c3b4a"
        strokeWidth="12"
        fill="none"
        strokeLinecap="round"
      />
      <g transform="translate(150 214)">
        <rect x="-12" y="-22" width="24" height="5" rx="1" fill="#c9a15b" />
        <polygon points="-11,-16 11,-16 15,16 -15,16" fill="#f4b860" />
        <rect x="-9" y="15" width="18" height="4" fill="#c9a15b" />
        <path d="M-4 -4h8M-5 4h10" stroke="#a86428" strokeWidth="1" opacity="0.6" />
        <path d="M0 -22 V-36" stroke="#c9a15b" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function SeatedSora({ className }: FigureProps) {
  return (
    <svg className={className} viewBox="0 0 240 300" aria-hidden="true">
      <ellipse className="lantern-glow" cx="196" cy="176" rx="28" ry="34" fill="#f4b860" opacity="0.4" />
      <path
        d="M78 86c-8 8-20 40-16 78 8 10 20 16 34 18 6-28 4-52 2-70 8-8 20-6 28-18-10-16-28-22-48-8z"
        fill="#1c3b4a"
      />
      <path
        d="M70 118c28 10 52 6 64 20-6 12-2 24 6 34-20-2-36 4-50 14 2-22-2-42-20-68z"
        fill="#e8d4d1"
      />
      <path d="M108 150c16 4 26 16 24 30-10 8-24 8-32 2 0-12 2-22 8-32z" fill="#7a4a32" />
      <circle cx="116" cy="166" r="2.6" fill="#e6c36a" />
      <ellipse cx="108" cy="62" rx="16" ry="20" fill="#e6c4ae" />
      <path
        d="M86 46c6-22 40-26 50-6 2 8-6 12-12 8-8-6-20-4-26 4-6 6-14 2-12-6z"
        fill="#2a2228"
      />
      <path d="M92 40l14-8" stroke="#e6c36a" strokeWidth="2" strokeLinecap="round" />
      <path d="M114 62c4 1 8 3 9 4" stroke="#3a2a24" strokeWidth="1.4" fill="none" />
      <path d="M92 168c28 10 70 16 96 8 4 16-2 28-16 32H86c-10-8-8-24 6-40z" fill="#1c3b4a" />
      <path d="M86 206c20 8 70 14 108 2" stroke="#16313d" strokeWidth="8" fill="none" />
      <path d="M96 214h28l4 14H92z" fill="#241810" />
      <path d="M150 210h34l6 16h-36z" fill="#241810" />
      <path
        d="M132 132c24 10 36 28 40 46"
        stroke="#1c3b4a"
        strokeWidth="11"
        fill="none"
        strokeLinecap="round"
      />
      <g transform="translate(176 168)">
        <rect x="-10" y="-16" width="20" height="4" fill="#c9a15b" />
        <polygon points="-9,-12 9,-12 12,14 -12,14" fill="#f4b860" />
        <rect x="-8" y="13" width="16" height="3" fill="#c9a15b" />
      </g>
    </svg>
  );
}
