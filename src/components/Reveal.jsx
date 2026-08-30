import { useEffect, useRef, useState } from 'react'

// Adds an `.in` class when the element scrolls into view (once).
// CSS handles the actual transition and respects prefers-reduced-motion.
export default function Reveal({ children, as: Tag = 'div', delay, className = '', ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') { setShown(true); return }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { setShown(true); io.unobserve(e.target) }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'in' : ''} ${className}`.trim()}
      data-delay={delay}
      {...rest}
    >
      {children}
    </Tag>
  )
}
