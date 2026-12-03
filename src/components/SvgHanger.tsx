interface SvgHangerProps {
  sizeLabel?: string;
  variant?: 'garment' | 'trouser';
}

export function SvgHanger({
  sizeLabel = 'M',
  variant = 'garment',
}: SvgHangerProps) {
  const uid = `${variant}-${sizeLabel.replace(/[^a-zA-Z0-9]/g, '') || 'M'}`;

  if (variant === 'trouser') {
    return (
      <svg
        viewBox="0 0 240 68"
        className="mx-auto block w-[74%] max-w-[196px] select-none overflow-visible drop-shadow-[0_2px_3px_rgba(51,45,37,0.16)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`chromeHook-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f7f7f7" />
            <stop offset="35%" stopColor="#9d9d9d" />
            <stop offset="68%" stopColor="#e9e9e9" />
            <stop offset="100%" stopColor="#595959" />
          </linearGradient>
          <linearGradient id={`barBody-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2e2b27" />
            <stop offset="55%" stopColor="#1b1917" />
            <stop offset="100%" stopColor="#11100f" />
          </linearGradient>
        </defs>

        {/* Chrome Hook */}
        <path
          d="M120,33 L120,21 C120,10 109,3 118,2 C128,1 134,8 131,15"
          fill="none"
          stroke={`url(#chromeHook-${uid})`}
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <rect x="115.5" y="27" width="9" height="6" rx="1.5" fill="#8a7350" />

        {/* Horizontal Matte-Black Trouser Clamp Bar */}
        <rect
          x="32"
          y="33"
          width="176"
          height="11"
          rx="3"
          fill={`url(#barBody-${uid})`}
          stroke="#0c0b0a"
          strokeWidth="1"
        />
        <line
          x1="36"
          y1="35.5"
          x2="204"
          y2="35.5"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />

        {/* Twin Brass-Screwed Waistband Clips */}
        {[58, 170].map((cx) => (
          <g key={cx} transform={`translate(${cx}, 41)`}>
            <rect
              x="0"
              y="0"
              width="12"
              height="18"
              rx="1.5"
              fill="#23201d"
              stroke="#0c0b0a"
              strokeWidth="1"
            />
            <rect x="2" y="13" width="8" height="4" rx="0.8" fill="#8a7350" />
            <circle cx="6" cy="5.5" r="1.4" fill="#c6ad83" />
          </g>
        ))}

        {/* Red Accent Tab */}
        <rect x="142" y="36" width="10" height="5" rx="1" fill="#a83228" />

        {/* Woven RAIL Label */}
        <g transform="translate(103, 31.5)">
          <rect
            x="0"
            y="0"
            width="34"
            height="14"
            rx="1"
            fill="#f4efe5"
            stroke="#ded5c4"
            strokeWidth="0.9"
          />
          <text
            x="17"
            y="10"
            textAnchor="middle"
            fill="#332d25"
            fontSize="7.5"
            fontFamily="Georgia, serif"
            fontWeight="700"
            letterSpacing="1.2"
          >
            RAIL
          </text>
        </g>

        {/* Hanging Size Tag */}
        <g transform="translate(186, 40)">
          <line x1="4" y1="-2" x2="9" y2="5" stroke="#7d7263" strokeWidth="1" />
          <rect
            x="1"
            y="5"
            width="17"
            height="20"
            rx="1.5"
            fill="#f4efe5"
            stroke="#c9bea9"
            strokeWidth="1"
          />
          <circle cx="9.5" cy="8.5" r="1.1" fill="#8a7350" />
          <text
            x="9.5"
            y="20"
            textAnchor="middle"
            fill="#332d25"
            fontSize="8"
            fontFamily="IBM Plex Mono, monospace"
            fontWeight="600"
          >
            {sizeLabel.slice(0, 3)}
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 86"
      className="mx-auto block w-[78%] max-w-[210px] select-none overflow-visible drop-shadow-[0_2px_3px_rgba(51,45,37,0.16)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`chromeHook-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f7f7f7" />
          <stop offset="35%" stopColor="#9d9d9d" />
          <stop offset="68%" stopColor="#e9e9e9" />
          <stop offset="100%" stopColor="#595959" />
        </linearGradient>
        <linearGradient id={`hangerBody-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2e2b27" />
          <stop offset="55%" stopColor="#1b1917" />
          <stop offset="100%" stopColor="#11100f" />
        </linearGradient>
      </defs>

      {/* Chrome Hook curving cleanly over the horizontal brass rail */}
      <path
        d="M120,30 L120,21 C120,10 109,3 118,2 C128,1 134,8 131,15"
        fill="none"
        stroke={`url(#chromeHook-${uid})`}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      {/* Brass collar nut */}
      <rect x="115.5" y="25" width="9" height="6" rx="1.5" fill="#8a7350" />

      {/* Matte Black Sculpted Hanger Shoulders */}
      <path
        d="M120,30 C106,30 96,35 74,45 L24,67 C16,71 15,79 24,81 C32,83 45,78 65,71 L175,71 C195,78 208,83 216,81 C225,79 224,71 216,67 L166,45 C144,35 134,30 120,30 Z"
        fill={`url(#hangerBody-${uid})`}
        stroke="#0c0b0a"
        strokeWidth="1"
      />
      {/* Top edge highlight */}
      <path
        d="M27,68 L76,47 C96,38 107,33 120,33 C133,33 144,38 164,47 L213,68"
        fill="none"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Red Accent Tab */}
      <rect x="142" y="42" width="12" height="5" rx="1" fill="#a83228" />

      {/* Woven RAIL Neck Label */}
      <g transform="translate(103, 41)">
        <rect
          x="0"
          y="0"
          width="34"
          height="14"
          rx="1"
          fill="#f4efe5"
          stroke="#ded5c4"
          strokeWidth="0.9"
        />
        <text
          x="17"
          y="10"
          textAnchor="middle"
          fill="#332d25"
          fontSize="7.5"
          fontFamily="Georgia, serif"
          fontWeight="700"
          letterSpacing="1.2"
        >
          RAIL
        </text>
      </g>

      {/* Hanging Size Tag on Right Shoulder */}
      <g transform="translate(178, 56)">
        <line x1="4" y1="-4" x2="9" y2="4" stroke="#7d7263" strokeWidth="1" />
        <rect
          x="1"
          y="4"
          width="17"
          height="20"
          rx="1.5"
          fill="#f4efe5"
          stroke="#c9bea9"
          strokeWidth="1"
        />
        <circle cx="9.5" cy="7.5" r="1.1" fill="#8a7350" />
        <text
          x="9.5"
          y="19"
          textAnchor="middle"
          fill="#332d25"
          fontSize="8"
          fontFamily="IBM Plex Mono, monospace"
          fontWeight="600"
        >
          {sizeLabel.slice(0, 3)}
        </text>
      </g>
    </svg>
  );
}
