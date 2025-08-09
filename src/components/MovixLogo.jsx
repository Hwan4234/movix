export function MovixLogo({ size = 28, label = 'Movix' }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={label}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="mvx-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopOpacity="1" stopColor="#6AA3FF"/>
          <stop offset="100%" stopOpacity="1" stopColor="#9A6AFF"/>
        </linearGradient>
        <linearGradient id="mvx-gloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,.45)"/>
          <stop offset="100%" stopColor="rgba(255,255,255,0)"/>
        </linearGradient>
        <clipPath id="mvx-clip">
          <circle cx="32" cy="32" r="28"/>
        </clipPath>
      </defs>

      <circle cx="32" cy="32" r="28" fill="url(#mvx-grad)"/>
      <g clipPath="url(#mvx-clip)">
        <ellipse cx="32" cy="18" rx="40" ry="24" fill="url(#mvx-gloss)"/>
      </g>

      <path d="M17 42 L24 22 L32 34 L40 22 L47 42" fill="none" stroke="white" strokeWidth="4" strokeLinejoin="round"/>
      <polygon points="36,32 48,38 36,44" fill="white" opacity="0.95"/>
    </svg>
  );
}

export function MovixWordmark({ height = 28, color = '#FFFFFF', label = 'Movix' }) {
  return (
    <svg
      height={height} viewBox="0 0 320 64" role="img" aria-label={label}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="mvx-word" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6AA3FF"/>
          <stop offset="100%" stopColor="#9A6AFF"/>
        </linearGradient>
      </defs>

      <g transform="translate(0,0) scale(1)">
        <circle cx="32" cy="32" r="28" fill="url(#mvx-word)"/>
        <path d="M17 42 L24 22 L32 34 L40 22 L47 42" fill="none" stroke="white" strokeWidth="4" strokeLinejoin="round"/>
        <polygon points="36,32 48,38 36,44" fill="white" opacity="0.95"/>
      </g>

      <g transform="translate(76,7)">
        <text x="0" y="38" fontFamily="Montserrat, system-ui, sans-serif" fontWeight="800"
              fontSize="36" fill={color} letterSpacing=".5">
          Movix
        </text>
      </g>
    </svg>
  );
}


