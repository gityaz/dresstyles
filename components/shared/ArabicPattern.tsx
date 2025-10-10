export function ArabicPattern({
  className = "",
  color = "#D4AF37",
  opacity = 0.1,
}: {
  className?: string
  color?: string
  opacity?: number
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 800 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity }}
    >
      <pattern
        id="arabicPattern"
        x="0"
        y="0"
        width="200"
        height="200"
        patternUnits="userSpaceOnUse"
      >
        {/* Geometric Islamic Pattern */}
        <g fill={color}>
          {/* Central Star */}
          <path d="M100 50 L115 85 L150 85 L125 110 L135 145 L100 120 L65 145 L75 110 L50 85 L85 85 Z" />

          {/* Corner Elements */}
          <path d="M0 0 L30 0 L15 15 Z" />
          <path d="M170 0 L200 0 L185 15 Z" />
          <path d="M0 200 L30 200 L15 185 Z" />
          <path d="M170 200 L200 200 L185 185 Z" />

          {/* Connecting Lines */}
          <rect x="95" y="0" width="10" height="50" />
          <rect x="95" y="150" width="10" height="50" />
          <rect x="0" y="95" width="50" height="10" />
          <rect x="150" y="95" width="50" height="10" />

          {/* Circular Elements */}
          <circle cx="50" cy="50" r="15" fill="none" stroke={color} strokeWidth="2" />
          <circle cx="150" cy="50" r="15" fill="none" stroke={color} strokeWidth="2" />
          <circle cx="50" cy="150" r="15" fill="none" stroke={color} strokeWidth="2" />
          <circle cx="150" cy="150" r="15" fill="none" stroke={color} strokeWidth="2" />
        </g>
      </pattern>
      <rect width="800" height="800" fill="url(#arabicPattern)" />
    </svg>
  )
}

export function ArabicDivider({
  className = "",
  color = "#D4AF37",
}: {
  className?: string
  color?: string
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <path
        d="M0,50 Q150,10 300,50 T600,50 T900,50 T1200,50"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      <g transform="translate(600, 50)">
        <path
          d="M-30,-20 L-10,0 L-30,20 M30,-20 L10,0 L30,20"
          stroke={color}
          strokeWidth="2"
          fill="none"
        />
        <circle cx="0" cy="0" r="8" fill={color} />
      </g>
    </svg>
  )
}