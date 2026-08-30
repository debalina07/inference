import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'
import CTA from '../components/CTA.jsx'
import { levels } from '../data/curriculum.js'

function ClassCard({ grade, topics, n }) {
  return (
    <article className="card class-card">
      <div className="ch">
        <span className="grade">Class <span>{grade}</span></span>
        <span className="num-chip">{topics.length} modules</span>
      </div>
      <div>
        {topics.map((t) => (
          <div className="topic" key={t}>
            <span className="tk"><Icon name="spark" size={16} /></span>
            <span>{t}</span>
          </div>
        ))}
      </div>
    </article>
  )
}

export default function Classes() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">curriculum</span>
          </Reveal>
          <Reveal as="h1" delay="1">Our curriculum</Reveal>
          <Reveal as="p" delay="2">
            CBSE-aligned computer and AI education designed for every age group — a single path
            that grows with your child from Class 6 to Class 12.
          </Reveal>
          <Reveal delay="3" style={{ marginTop: '1.6rem', display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-accent">
              Book a free demo <Icon name="arrow" size={18} className="arw" />
            </Link>
            <a href="#foundation" className="btn btn-ghost">Jump to Class 6</a>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {levels.map((lvl, li) => (
            <div className="curriculum-level" id={lvl.id} key={lvl.id}>
              <Reveal className="level-header">
                <span className="idx">{lvl.tag}</span>
                <h2>{lvl.name}</h2>
                <span className="badge">{lvl.range}</span>
                <p style={{ flexBasis: '100%', color: 'var(--muted)', margin: '0.4rem 0 0' }}>
                  {lvl.blurb}
                </p>
              </Reveal>

              <div className="grid grid-3" style={{ marginTop: '1.6rem' }}>
                {lvl.classes.map((c, ci) => (
                  <Reveal key={c.grade} delay={String((ci % 3) + 1)}>
                    <ClassCard grade={c.grade} topics={c.topics} n={li} />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTA
        title="Not sure which class fits?"
        text="Book a free demo and we'll place your child at exactly the right level — no guesswork."
      />
    </>
  )
}
