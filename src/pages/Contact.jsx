import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'

// ── How the form sends ────────────────────────────────────────────────
// Out of the box it opens a pre-filled email to the address below (works on
// GitHub Pages with zero setup). To collect submissions automatically instead,
// create a free form endpoint (e.g. Formspree/Getform) and paste it here:
const FORM_ENDPOINT = '' // e.g. 'https://formspree.io/f/xxxxxxx'
const CONTACT_EMAIL = 'db.cts7@gmail.com'
// ──────────────────────────────────────────────────────────────────────

const gradeOptions = ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12']

const info = [
  { icon: 'mail', k: 'Email', v: 'db.cts7@gmail.com', href: 'mailto:db.cts7@gmail.com' },
  { icon: 'phone', k: 'Phone', v: '+91 83369 25903', href: 'tel:+918336925903' },
  { icon: 'pin', k: 'Location', v: 'Kolkata, West Bengal, India' },
  { icon: 'clock', k: 'Class hours', v: 'Mon–Sat · 7–9 AM & 7–9 PM' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', grade: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const validate = () => {
    const err = {}
    if (!form.name.trim()) err.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Enter a valid email address.'
    if (form.phone && !/^[0-9+\-\s()]{7,}$/.test(form.phone)) err.phone = 'Enter a valid phone number.'
    if (!form.message.trim()) err.message = 'Tell us a little about your child.'
    setErrors(err)
    return Object.keys(err).length === 0
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    if (FORM_ENDPOINT) {
      try {
        setBusy(true)
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        })
        if (res.ok) setSent(true)
      } finally {
        setBusy(false)
      }
    } else {
      // Zero-config fallback: open the visitor's email app with a pre-filled draft.
      const subject = `Demo class enquiry — ${form.name}${form.grade ? ` (${form.grade})` : ''}`
      const body =
        `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || '—'}\n` +
        `Class: ${form.grade || '—'}\n\n${form.message}`
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setSent(true)
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal><span className="eyebrow">get in touch</span></Reveal>
          <Reveal as="h1" delay="1">Let’s talk about your child’s next step</Reveal>
          <Reveal as="p" delay="2">
            Ready to enroll, or just have questions? Send a message and we’ll get back to you —
            or book a free demo class to see the difference firsthand.
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <Reveal>
            <div className="card" style={{ padding: 'clamp(1.4rem,3vw,2rem)' }}>
              <span className="eyebrow">contact information</span>
              <h2 style={{ fontSize: 'var(--fs-h3)', margin: '0.6rem 0 0.4rem' }}>
                We’d love to hear from you
              </h2>
              <div style={{ marginTop: '0.6rem' }}>
                {info.map((it) => (
                  <div className="info-item" key={it.k}>
                    <span className="icon-tile"><Icon name={it.icon} /></span>
                    <div>
                      <div className="k">{it.k}</div>
                      {it.href ? (
                        <a className="v" href={it.href}>{it.v}</a>
                      ) : (
                        <div className="v">{it.v}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: '1.4rem',
                  padding: '1.1rem 1.2rem',
                  borderRadius: '14px',
                  background: 'var(--lilac)',
                }}
              >
                <strong style={{ fontFamily: 'var(--font-display)' }}>🎓 Free trial class</strong>
                <p style={{ color: 'var(--muted)', fontSize: '0.92rem', margin: '0.35rem 0 0' }}>
                  Not sure if it’s right for your child? Book a free demo and see for yourself.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay="1">
            <div className="card" style={{ padding: 'clamp(1.4rem,3vw,2rem)' }}>
              {sent ? (
                <div className="form-success" role="status">
                  <Icon name="spark" size={22} style={{ color: '#2fbf71', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Thanks — your message is on its way.</strong>
                    <p style={{ margin: '0.3rem 0 0' }}>
                      {FORM_ENDPOINT
                        ? 'We’ll reply as soon as we can, usually within a day.'
                        : 'Your email app should have opened with a draft. Just hit send and we’ll be in touch.'}
                    </p>
                  </div>
                </div>
              ) : (
                <form className="form" onSubmit={onSubmit} noValidate>
                  <span className="eyebrow">book a demo</span>
                  <h2 style={{ fontSize: 'var(--fs-h3)', margin: '0.2rem 0 0.4rem' }}>
                    Send an enquiry
                  </h2>

                  <div className="form-row">
                    <div className={`field ${errors.name ? 'invalid' : ''}`}>
                      <label htmlFor="name">Your name <span className="req">*</span></label>
                      <input id="name" type="text" value={form.name} onChange={set('name')} placeholder="e.g. Priya Sharma" autoComplete="name" />
                      {errors.name && <span className="err">{errors.name}</span>}
                    </div>
                    <div className={`field ${errors.email ? 'invalid' : ''}`}>
                      <label htmlFor="email">Email <span className="req">*</span></label>
                      <input id="email" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" />
                      {errors.email && <span className="err">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className={`field ${errors.phone ? 'invalid' : ''}`}>
                      <label htmlFor="phone">Phone</label>
                      <input id="phone" type="tel" value={form.phone} onChange={set('phone')} placeholder="+91 …" autoComplete="tel" />
                      {errors.phone && <span className="err">{errors.phone}</span>}
                    </div>
                    <div className="field">
                      <label htmlFor="grade">Child’s class</label>
                      <select id="grade" value={form.grade} onChange={set('grade')}>
                        <option value="">Select a class</option>
                        {gradeOptions.map((g) => <option key={g} value={g}>{g}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className={`field ${errors.message ? 'invalid' : ''}`}>
                    <label htmlFor="message">Message <span className="req">*</span></label>
                    <textarea id="message" value={form.message} onChange={set('message')} placeholder="Tell us about your child and what you’re looking for." />
                    {errors.message && <span className="err">{errors.message}</span>}
                  </div>

                  <button type="submit" className="btn btn-primary" disabled={busy} style={{ justifyContent: 'center' }}>
                    {busy ? 'Sending…' : 'Send message'} <Icon name="arrow" size={18} className="arw" />
                  </button>
                  <p className="form-note">
                    We’ll only use your details to reply about classes. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
