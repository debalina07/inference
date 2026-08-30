import { useState } from 'react'
import { asset } from '../lib/asset.js'

// Renders a real image from /public/images. If that file isn't in the repo yet,
// it swaps to a branded inline-SVG placeholder showing the label + expected
// filename — so the site looks complete now and upgrades the instant you add
// the real photo under the same name.
function placeholder(label, file, w, h) {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ECE9FF"/>
      <stop offset="1" stop-color="#F7F5FF"/>
    </linearGradient>
    <pattern id="d" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.4" fill="#5A47F5" opacity="0.18"/>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#d)"/>
  <g fill="none" stroke="#5A47F5" stroke-width="2" opacity="0.55">
    <rect x="${w / 2 - 26}" y="${h / 2 - 34}" width="52" height="40" rx="6"/>
    <circle cx="${w / 2 - 10}" cy="${h / 2 - 18}" r="5"/>
    <path d="M${w / 2 - 24} ${h / 2 + 4} l16 -14 10 10 8 -6 12 10" stroke-linejoin="round"/>
  </g>
  <text x="50%" y="${h / 2 + 26}" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="13" fill="#5A47F5" font-weight="600">${label}</text>
  <text x="50%" y="${h / 2 + 46}" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="11" fill="#8b8fb0">images/${file}</text>
</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`
}

export default function Img({ file, label = 'Image', w = 800, h = 600, className = '', alt, ...rest }) {
  const [src, setSrc] = useState(asset(`images/${file}`))
  const fallback = placeholder(label, file, w, h)
  return (
    <img
      src={src}
      alt={alt ?? label}
      loading="lazy"
      decoding="async"
      width={w}
      height={h}
      className={className}
      onError={() => { if (src !== fallback) setSrc(fallback) }}
      {...rest}
    />
  )
}
