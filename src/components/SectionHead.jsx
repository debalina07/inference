import Reveal from './Reveal.jsx'

export default function SectionHead({ eyebrow, title, children, center = false }) {
  return (
    <Reveal className={`head ${center ? 'center' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </Reveal>
  )
}
