interface DoodleHappyBirthdayProps {
  darkBg?: boolean;
  className?: string;
}

const HAPPY_LETTERS = [
  {ch: 'H', x: 142, y: 158, fill: 'url(#pat-pink-wave)', rot: -3},
  {ch: 'A', x: 212, y: 156, fill: 'url(#pat-dots)', rot: 2},
  {ch: 'P', x: 280, y: 158, fill: '#FFE7EF', rot: -2},
  {ch: 'P', x: 344, y: 156, fill: 'url(#pat-blue-grid)', rot: 3},
  {ch: 'Y', x: 412, y: 159, fill: 'url(#pat-pink-zig)', rot: -2},
];

const BIRTHDAY_LETTERS = [
  {ch: 'B', x: 96, y: 248, fill: 'url(#pat-dots-pink)', rot: -2},
  {ch: 'I', x: 149, y: 247, fill: 'url(#pat-pink-wave)', rot: 1},
  {ch: 'R', x: 196, y: 248, fill: '#FFC2D6', rot: -2},
  {ch: 'T', x: 254, y: 247, fill: 'url(#pat-blue-dots)', rot: 2},
  {ch: 'H', x: 314, y: 248, fill: 'url(#pat-blue-check)', rot: -1},
  {ch: 'D', x: 378, y: 247, fill: 'url(#pat-pink-stripe)', rot: 2},
  {ch: 'A', x: 440, y: 248, fill: 'url(#pat-dots)', rot: -3},
  {ch: 'Y', x: 498, y: 249, fill: 'url(#pat-pink-zig)', rot: 2},
];

export function DoodleHappyBirthday({
  darkBg = false,
  className = '',
}: DoodleHappyBirthdayProps) {
  const strokeColor = darkBg ? '#1F0B16' : '#261820';
  const shadowColor = darkBg ? '#16060F' : '#261820';

  return (
    <div dir="ltr" className={`mx-auto w-full max-w-[540px] select-none ${className}`}>
      <svg
        viewBox="0 0 580 280"
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Happy Birthday"
      >
        <defs>
          {/* Pink wavy stripes */}
          <pattern id="pat-pink-wave" width="16" height="14" patternUnits="userSpaceOnUse">
            <rect width="16" height="14" fill="#FFFDFB" />
            <path d="M0 7 Q4 3 8 7 T16 7" fill="none" stroke="#FF8EB4" strokeWidth="2.8" />
          </pattern>

          {/* Cream polka/oval dots */}
          <pattern id="pat-dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <rect width="14" height="14" fill="#FFFDFB" />
            <ellipse cx="4" cy="4" rx="2" ry="2.8" fill="none" stroke="#261820" strokeWidth="1.2" />
            <ellipse cx="11" cy="11" rx="1.6" ry="2.2" fill="none" stroke="#261820" strokeWidth="1.1" />
          </pattern>

          {/* Blush tiny dots */}
          <pattern id="pat-dots-pink" width="12" height="12" patternUnits="userSpaceOnUse">
            <rect width="12" height="12" fill="#FFEFF4" />
            <circle cx="3" cy="3" r="1.2" fill="#261820" />
            <circle cx="9" cy="8" r="1.1" fill="#C92A57" />
          </pattern>

          {/* Blue thin grid */}
          <pattern id="pat-blue-grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <rect width="10" height="10" fill="#FFFFFF" />
            <path d="M10 0 L0 0 0 10" fill="none" stroke="#4D91C6" strokeWidth="1.4" />
          </pattern>

          {/* Pink zigzag */}
          <pattern id="pat-pink-zig" width="14" height="14" patternUnits="userSpaceOnUse">
            <rect width="14" height="14" fill="#FFD1E0" />
            <path d="M0 10 L7 4 L14 10" fill="none" stroke="#261820" strokeWidth="1.3" />
          </pattern>

          {/* Blue dotted circles */}
          <pattern id="pat-blue-dots" width="12" height="14" patternUnits="userSpaceOnUse">
            <rect width="12" height="14" fill="#FFFFFF" />
            <circle cx="6" cy="7" r="2.4" fill="none" stroke="#3A83BC" strokeWidth="1.5" />
          </pattern>

          {/* Sky blue diagonal gingham */}
          <pattern id="pat-blue-check" width="14" height="14" patternUnits="userSpaceOnUse">
            <rect width="14" height="14" fill="#3290D0" />
            <path d="M0 0 L14 14 M14 0 L0 14" stroke="#FFFFFF" strokeWidth="1.6" />
          </pattern>

          {/* Soft pink horizontal stripes */}
          <pattern id="pat-pink-stripe" width="10" height="10" patternUnits="userSpaceOnUse">
            <rect width="10" height="10" fill="#FFFFFF" />
            <rect width="10" height="4.5" fill="#F9B4CA" />
          </pattern>

          {/* Pink balloon stripes */}
          <pattern id="pat-balloon-pink" width="12" height="12" patternUnits="userSpaceOnUse">
            <rect width="12" height="12" fill="#FFFFFF" />
            <rect width="12" height="5.5" fill="#F7A8C4" />
          </pattern>

          {/* Blue balloon plaid */}
          <pattern id="pat-balloon-blue" width="12" height="12" patternUnits="userSpaceOnUse">
            <rect width="12" height="12" fill="#FFFFFF" />
            <rect width="6" height="12" fill="#2E86C1" fillOpacity="0.85" />
            <rect width="12" height="6" fill="#2E86C1" fillOpacity="0.7" />
          </pattern>
        </defs>

        {/* Cute Golden Doodle Crown centered above HAPPY */}
        <g transform="translate(248 16) rotate(-4 42 28)" className="sticker-wiggle">
          <path
            d="M8 54 L14 20 L32 34 L44 10 L56 34 L74 20 L80 54 Z"
            fill="#F9C74F"
            stroke={strokeColor}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="18" r="4" fill="#F08A4B" stroke={strokeColor} strokeWidth="2.2" />
          <circle cx="44" cy="8" r="4.5" fill="#F08A4B" stroke={strokeColor} strokeWidth="2.2" />
          <circle cx="74" cy="18" r="4" fill="#F08A4B" stroke={strokeColor} strokeWidth="2.2" />
        </g>

        {/* Left Striped Pink Doodle Balloon */}
        <g className="balloon-bob">
          <path
            d="M66 138 C52 160, 78 175, 68 198"
            fill="none"
            stroke={darkBg ? '#F3D185' : '#261820'}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <ellipse
            cx="66"
            cy="106"
            rx="28"
            ry="32"
            transform="rotate(-12 66 106)"
            fill="url(#pat-balloon-pink)"
            stroke={strokeColor}
            strokeWidth="2.8"
          />
          <polygon points="62,138 72,136 69,144" fill="#F7A8C4" stroke={strokeColor} strokeWidth="1.8" />
        </g>

        {/* Right Blue Plaid Doodle Balloon */}
        <g className="balloon-bob-slow">
          <path
            d="M510 138 C522 158, 496 178, 506 202"
            fill="none"
            stroke={darkBg ? '#F3D185' : '#261820'}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <ellipse
            cx="512"
            cy="104"
            rx="27"
            ry="32"
            transform="rotate(14 512 104)"
            fill="url(#pat-balloon-blue)"
            stroke={strokeColor}
            strokeWidth="2.8"
          />
          <polygon points="506,135 516,137 509,143" fill="#2E86C1" stroke={strokeColor} strokeWidth="1.8" />
        </g>

        {/* Line 1: HAPPY */}
        <g fontFamily="Fredoka, Cairo, sans-serif" fontWeight="700" fontSize="82" textAnchor="middle">
          {HAPPY_LETTERS.map((item) => (
            <g key={`h-${item.x}`} transform={`rotate(${item.rot} ${item.x} ${item.y})`}>
              {/* Sketchy offset doodle shadow */}
              <text
                x={item.x + 4}
                y={item.y + 4}
                fill={shadowColor}
                stroke={shadowColor}
                strokeWidth="5"
                strokeLinejoin="round"
              >
                {item.ch}
              </text>
              {/* Pattern-filled letter */}
              <text
                x={item.x}
                y={item.y}
                fill={item.fill}
                stroke={strokeColor}
                strokeWidth="3.2"
                strokeLinejoin="round"
              >
                {item.ch}
              </text>
            </g>
          ))}
        </g>

        {/* Line 2: BIRTHDAY */}
        <g fontFamily="Fredoka, Cairo, sans-serif" fontWeight="700" fontSize="72" textAnchor="middle">
          {BIRTHDAY_LETTERS.map((item) => (
            <g key={`b-${item.x}`} transform={`rotate(${item.rot} ${item.x} ${item.y})`}>
              <text
                x={item.x + 3.5}
                y={item.y + 3.5}
                fill={shadowColor}
                stroke={shadowColor}
                strokeWidth="4.5"
                strokeLinejoin="round"
              >
                {item.ch}
              </text>
              <text
                x={item.x}
                y={item.y}
                fill={item.fill}
                stroke={strokeColor}
                strokeWidth="3"
                strokeLinejoin="round"
              >
                {item.ch}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
