export default function MonsteraLeaf({ className = '', holeColor = 'var(--cream)' }) {
  return (
    <svg
      viewBox="0 0 400 520"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M210 500
           C 110 495, 30 410, 34 300
           C 37 205, 100 130, 165 75
           C 178 64, 196 48, 208 24
           C 214 12, 220 4, 226 14
           C 232 26, 226 46, 214 66
           C 232 60, 252 44, 268 20
           C 276 8, 284 2, 288 14
           C 292 28, 280 50, 262 70
           C 288 78, 316 92, 336 118
           C 366 156, 378 206, 372 254
           C 368 284, 354 308, 344 332
           C 358 354, 366 380, 358 408
           C 348 442, 316 470, 278 486
           C 258 494, 234 500, 210 500 Z"
        fill="currentColor"
      />
      <ellipse cx="150" cy="230" rx="21" ry="30" fill={holeColor} />
      <ellipse cx="235" cy="150" rx="15" ry="22" fill={holeColor} />
      <ellipse cx="195" cy="350" rx="19" ry="26" fill={holeColor} />
      <ellipse cx="270" cy="280" rx="14" ry="20" fill={holeColor} />
      <ellipse cx="120" cy="360" rx="12" ry="17" fill={holeColor} />

      <path
        d="M210 500 C 200 380, 195 260, 200 140 C 202 100, 210 60, 226 14"
        stroke={holeColor}
        strokeWidth="2.5"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M205 300 C 240 280, 270 260, 300 220"
        stroke={holeColor}
        strokeWidth="1.6"
        fill="none"
        opacity="0.4"
      />
      <path
        d="M200 220 C 165 200, 130 180, 100 150"
        stroke={holeColor}
        strokeWidth="1.6"
        fill="none"
        opacity="0.4"
      />
    </svg>
  )
}