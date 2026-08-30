import { Link } from 'react-router-dom'

// Abstract "inference" glyph: three input nodes converging to one output node —
// a small nod to how a model reasons from inputs to a conclusion.
export function Mark({ className = 'mark' }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="38" height="38" rx="11" fill="#0E1130" />
      <g stroke="#7C6BFF" strokeWidth="1.8" strokeLinecap="round">
        <path d="M11 12h6M11 20h6M11 28h6" />
        <path d="M17 12c6 0 4 8 8 8M17 20h8M17 28c6 0 4-8 8-8" />
      </g>
      <circle cx="10" cy="12" r="2.1" fill="#7C6BFF" />
      <circle cx="10" cy="20" r="2.1" fill="#7C6BFF" />
      <circle cx="10" cy="28" r="2.1" fill="#7C6BFF" />
      <circle cx="27" cy="20" r="3.2" fill="#FDB022" />
    </svg>
  )
}

export default function Brand({ footer = false }) {
  return (
    <Link to="/" className="brand" aria-label="Inference — home">
      <Mark />
      <span>
        Inference
        <small>Computer &amp; AI · 6–12</small>
      </span>
    </Link>
  )
}
