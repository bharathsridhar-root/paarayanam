// A small decorative kolam/rangoli style dot-grid motif, drawn as inline
// SVG so it stays crisp and theme aware. Purely decorative.
export default function Rangoli({ className = '', size = 96 }) {
  const dots = []
  const rings = [0, 1, 2, 3]
  const center = 48
  rings.forEach((ring) => {
    const count = ring === 0 ? 1 : ring * 6
    const radius = ring * 13
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      dots.push({
        x: center + radius * Math.cos(angle),
        y: center + radius * Math.sin(angle),
        r: ring === 0 ? 3 : 2.2,
      })
    }
  })

  return (
    <svg
      className={`rangoli ${className}`}
      width={size}
      height={size}
      viewBox="0 0 96 96"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.55">
        <circle cx="48" cy="48" r="13" />
        <circle cx="48" cy="48" r="26" />
        <circle cx="48" cy="48" r="39" />
        <path d="M48 9 L48 87 M9 48 L87 48 M18 18 L78 78 M78 18 L18 78" strokeWidth="0.5" opacity="0.6" />
      </g>
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="currentColor" opacity="0.85" />
      ))}
      <circle cx="48" cy="48" r="4.5" fill="currentColor" />
    </svg>
  )
}
