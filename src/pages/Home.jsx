import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'
import Img from '../components/Img.jsx'
import SectionHead from '../components/SectionHead.jsx'
import StatCounter from '../components/StatCounter.jsx'
import Testimonials from '../components/Testimonials.jsx'
import FAQ from '../components/FAQ.jsx'
import CTA from '../components/CTA.jsx'
import { stats, features, steps } from '../data/content.js'
import { levels } from '../data/curriculum.js'

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <Reveal>
              <span className="pill">🎓&nbsp; CBSE-aligned · Class 6–12</span>
            </Reveal>
            <Reveal as="h1" delay="1">
              Computer &amp; AI classes that kids <span className="hl">actually love</span>.
            </Reveal>
            <Reveal as="p" delay="2" className="hero-lead">
              Hands-on, practical lessons that take students from their first click to Python,
              web development and AI — perfectly matched to what they study in school.
            </Reveal>
            <Reveal delay="3" className="hero-cta">
              <Link to="/contact" className="btn btn-accent">
                Book a free demo <Icon name="arrow" size={18} className="arw" />
              </Link>
              <Link to="/classes" className="btn btn-ghost">View curriculum</Link>
            </Reveal>
            <Reveal delay="4" className="hero-tokens" aria-hidden="true">
              <span className="tk">first click</span>
              <span className="flow">→</span>
              <span className="tk">Scratch</span>
              <span className="flow">→</span>
              <span className="tk">Python</span>
              <span className="flow">→</span>
              <span className="tk">AI</span>
            </Reveal>
          </div>

          <Reveal delay="2" className="hero-visual">
            <div className="hero-frame">
              <Img
                file="hero-classroom.jpg"
                label="Students learning to code"
                w={720}
                h={560}
                className="hero-img"
                alt="Students learning computers and AI in a bright classroom"
              />
              <div className="hero-badge b1">
                <span className="n">7</span>
                <span className="l">class<br />levels</span>
              </div>
              <div className="hero-badge b2">
                <Icon name="spark" size={20} style={{ color: 'var(--amber)' }} />
                <div>
                  <div className="n" style={{ fontSize: '1rem' }}>Free demo</div>
                  <span className="l">before you enroll</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Stats() {
  return (
    <section className="section" style={{ paddingTop: 'clamp(2.5rem,5vw,4rem)' }}>
      <div className="container">
        <Reveal className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <StatCounter to={s.num} suffix={s.suffix} />
              <div className="lab">{s.label}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section className="section section-tint">
      <div className="container">
        <SectionHead eyebrow="why families choose inference" title="Learning that sticks — because kids build things">
          We make computers exciting, practical, and aligned with what your child studies in school.
        </SectionHead>

        <div className="grid grid-3" style={{ marginTop: '2.4rem' }}>
          {features.map((f, idx) => (
            <Reveal key={f.title} delay={String((idx % 3) + 1)}>
              <article className="card feature">
                <div className="icon-tile"><Icon name={f.icon} /></div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function PathPreview() {
  return (
    <section className="section section-dark">
      <div className="container">
        <SectionHead eyebrow="the learning path" title="One clear path, Class 6 to Class 12">
          Every student joins a level that fits, then levels up year by year — from visual
          coding to board-ready Python, databases and AI.
        </SectionHead>

        <div className="path-levels" style={{ marginTop: '2.4rem' }}>
          {levels.map((lvl, idx) => (
            <Reveal key={lvl.id} delay={String(idx + 1)}>
              <article className="level">
                <span className="level-tag">{lvl.tag}</span>
                <h3>{lvl.name}</h3>
                <p className="range">{lvl.range}</p>
                <div className="level-line" aria-hidden="true">
                  <span className="level-dot" />
                  <span className="level-track" />
                </div>
                <div className="classes-mini">
                  {lvl.classes.map((c) => (
                    <div className="class-mini" key={c.grade}>
                      <span className="cls">Class {c.grade}</span>
                      <span className="top">{c.topics[0]} · {c.topics[2] ?? c.topics[1]}</span>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="center" style={{ marginTop: '2.4rem' }}>
          <Link to="/classes" className="btn btn-ghost">
            See the full curriculum <Icon name="arrow" size={17} className="arw" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function Steps() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="how it works" title="From first hello to first project">
          Getting started is simple — and it begins with a class that costs nothing.
        </SectionHead>

        <div className="steps" style={{ marginTop: '2.4rem' }}>
          {steps.map((s, idx) => (
            <Reveal key={s.title} delay={String(idx + 1)}>
              <article className="step">
                <span className="snum">STEP {String(idx + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <PathPreview />
      <Steps />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  )
}
