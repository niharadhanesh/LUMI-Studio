export default function LilyFlower({ className = '', flip = false }) {
  const petal =
    'M110 150 C 92 118, 80 66, 96 18 C 100 8, 108 6, 112 16 C 130 64, 128 116, 110 150 Z'

  const angles = [0, 55, 115, 180, 245, 305]

  return (
    <svg
      viewBox="0 0 260 320"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <defs>
        <linearGradient id="lilyPetal" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#e2a933" />
          <stop offset="55%" stopColor="#f3cf5f" />
          <stop offset="100%" stopColor="#fbe6a4" />
        </linearGradient>
        <linearGradient id="lilyBud" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#9fae55" />
          <stop offset="60%" stopColor="#e8c65f" />
          <stop offset="100%" stopColor="#f3d878" />
        </linearGradient>
      </defs>

      <path d="M108 300 C 106 250, 104 210, 108 172" stroke="#7c8a4e" strokeWidth="3.5" fill="none" />

      <path d="M108 260 C 78 252, 54 260, 36 284 C 66 288, 92 282, 108 260 Z" fill="#8a9a52" />
      <path d="M108 220 C 136 210, 158 216, 176 236 C 148 244, 122 240, 108 220 Z" fill="#7c8a4e" />

      <path d="M120 170 C 160 158, 195 130, 218 88" stroke="#7c8a4e" strokeWidth="2.4" fill="none" />

      <g>
        {angles.map((angle) => (
          <path
            key={angle}
            d={petal}
            fill="url(#lilyPetal)"
            stroke="#c98a2c"
            strokeWidth="0.6"
            transform={`rotate(${angle} 110 150)`}
          />
        ))}

        {[
          [104, 128], [113, 122], [98, 118], [120, 132], [108, 112], [92, 132],
        ].map(([cx, cy], i) => (
          <ellipse key={i} cx={cx} cy={cy} rx="2.4" ry="1.6" fill="#a4451f" opacity="0.85" />
        ))}

        {[-30, -12, 6, 24, 42].map((angle, i) => (
          <g key={i} transform={`rotate(${angle} 110 150)`}>
            <path d="M110 148 C 110 118, 108 92, 104 66" stroke="#c98a2c" strokeWidth="1.6" fill="none" />
            <ellipse cx="104" cy="62" rx="5" ry="8" fill="#7a3a1d" transform="rotate(20 104 62)" />
          </g>
        ))}

        <path d="M110 148 C 111 110, 111 78, 110 50" stroke="#e2a933" strokeWidth="2" fill="none" />
      </g>

      <g transform="translate(224 76) rotate(20)">
        <path
          d="M0 46 C -16 26, -14 -4, 0 -44 C 14 -4, 16 26, 0 46 Z"
          fill="url(#lilyBud)"
          stroke="#c98a2c"
          strokeWidth="1"
        />
        <path
          d="M0 46 C -16 26, -14 -4, 0 -44"
          stroke="#c98a2c"
          strokeWidth="1"
          fill="none"
          opacity="0.65"
        />
        <path d="M-8 32 C -18 27, -24 15, -22 2 C -10 4, -4 16, -8 32 Z" fill="#7c8a4e" />
      </g>
    </svg>
  )
}