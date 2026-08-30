import { useRef, useState } from 'react'
import { faqs } from '../data/content.js'
import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'

function Item({ q, a, open, onToggle, id }) {
  const inner = useRef(null)
  return (
    <div className={`faq-item ${open ? 'open' : ''}`}>
      <button
        className="faq-q"
        aria-expanded={open}
        aria-controls={`faq-panel-${id}`}
        id={`faq-btn-${id}`}
        onClick={onToggle}
      >
        <span>{q}</span>
        <span className="ic"><Icon name="plus" size={16} /></span>
      </button>
      <div
        className="faq-a"
        id={`faq-panel-${id}`}
        role="region"
        aria-labelledby={`faq-btn-${id}`}
        style={{ maxHeight: open ? `${inner.current?.scrollHeight ?? 400}px` : 0 }}
      >
        <div className="faq-a-inner" ref={inner}>{a}</div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="questions parents ask" title="Frequently asked questions" center>
          Everything you need before booking a free demo.
        </SectionHead>

        <Reveal className="faq" style={{ marginTop: '2.2rem' }}>
          {faqs.map((f, idx) => (
            <Item
              key={idx}
              id={idx}
              q={f.q}
              a={f.a}
              open={open === idx}
              onToggle={() => setOpen(open === idx ? -1 : idx)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
