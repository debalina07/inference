import { useState } from 'react'
import { testimonials } from '../data/content.js'
import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import Img from './Img.jsx'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const n = testimonials.length
  const go = (next) => setI((prev) => (next + n) % n)

  return (
    <section className="section section-dark">
      <div className="container">
        <SectionHead eyebrow="what parents say" title="Trusted by families across Kolkata">
          Real words from parents whose children learn with Inference.
        </SectionHead>

        <Reveal className="tst" style={{ marginTop: '2.4rem' }}>
          <div className="tst-viewport">
            <div
              className="tst-track"
              style={{ transform: `translateX(-${i * 100}%)` }}
              aria-live="polite"
            >
              {testimonials.map((t, idx) => (
                <figure
                  className="tst-slide"
                  key={idx}
                  aria-hidden={idx !== i}
                >
                  <Img
                    file={`parent-${idx + 1}.jpg`}
                    label={t.name}
                    w={180}
                    h={180}
                    className="tst-avatar"
                    alt={`${t.name}`}
                  />
                  <div>
                    <div className="tst-stars" aria-label={`${t.stars} out of 5 stars`}>
                      {'★'.repeat(t.stars)}
                    </div>
                    <blockquote className="tst-quote">“{t.quote}”</blockquote>
                    <figcaption className="tst-who">
                      <span className="name">{t.name}</span>
                      <span className="role"> — {t.role}</span>
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>
          </div>

          <div className="tst-controls">
            <div className="tst-dots" role="tablist" aria-label="Choose testimonial">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  className={`tst-dot ${idx === i ? 'active' : ''}`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  aria-selected={idx === i}
                  role="tab"
                  onClick={() => setI(idx)}
                />
              ))}
            </div>
            <div className="tst-arrows">
              <button className="tst-arrow" aria-label="Previous testimonial" onClick={() => go(i - 1)}>
                <Icon name="chevL" size={20} />
              </button>
              <button className="tst-arrow" aria-label="Next testimonial" onClick={() => go(i + 1)}>
                <Icon name="chevR" size={20} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
