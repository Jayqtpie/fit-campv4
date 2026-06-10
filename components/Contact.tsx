'use client'

import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import AnimatedSection from './AnimatedSection'
import { Mail, Phone, AtSign, Check } from 'lucide-react'

interface FormData {
  name: string; email: string; phone: string; pkg: string; wdate: string; message: string
}
interface Errors { name?: string; email?: string; phone?: string }

const validate = (data: FormData): Errors => {
  const errs: Errors = {}
  if (data.name.trim().length < 2) errs.name = 'Please enter your name'
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email.trim())) errs.email = 'Enter a valid email'
  if (data.phone.trim() && data.phone.trim().length < 7) errs.phone = 'Enter a valid number'
  return errs
}

export default function Contact() {
  const [data, setData] = useState<FormData>({ name: '', email: '', phone: '', pkg: 'The Signature — 12 Months', wdate: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...data, [field]: e.target.value }
    setData(next)
    if (touched[field]) setErrors(validate(next))
  }

  const blur = (field: keyof FormData) => () => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors(validate(data))
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(data)
    setErrors(errs)
    setTouched({ name: true, email: true, phone: true })
    if (Object.keys(errs).length === 0) setSubmitted(true)
  }

  return (
    <section className="section-pad bg-900" id="enquire">
      <div className="wrap contact-grid">
        <AnimatedSection className="contact-aside">
          <span className="eyebrow">Begin</span>
          <h3 style={{ marginTop: '18px' }}>Let&apos;s build your<br />best day.</h3>
          <p className="text-mute measure-sm" style={{ marginBottom: '22px' }}>
            Share a few details and we&apos;ll be in touch to arrange your private consultation.
          </p>
          <div className="contact-detail">
            <Mail className="ic" size={20} strokeWidth={1.3} />
            <div><div className="ct-l">Email</div><div className="ct-v">hello@groomsgetready.co</div></div>
          </div>
          <div className="contact-detail">
            <Phone className="ic" size={20} strokeWidth={1.3} />
            <div><div className="ct-l">Phone</div><div className="ct-v">+44 7000 000 000</div></div>
          </div>
          <div className="contact-detail">
            <AtSign className="ic" size={20} strokeWidth={1.3} />
            <div><div className="ct-l">Instagram</div><div className="ct-v">@groomsgetready</div></div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                className="form-card form-success"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="tick"><Check size={28} strokeWidth={1.5} /></div>
                <h3 className="serif" style={{ fontSize: '2rem' }}>Thank you.</h3>
                <p className="text-dim" style={{ marginTop: '10px', maxWidth: '38ch', marginInline: 'auto' }}>
                  Your enquiry is in. We&apos;ll be in touch shortly to arrange your private consultation and start building your plan.
                </p>
              </motion.div>
            ) : (
              <motion.div key="form" className="form-card" initial={{ opacity: 1 }}>
                <form onSubmit={submit} noValidate>
                  <div className="form-row">
                    <div className={`field${errors.name ? ' err' : ''}`}>
                      <label htmlFor="f-name">Full name</label>
                      <input id="f-name" type="text" placeholder="Your name" value={data.name} onChange={set('name')} onBlur={blur('name')} />
                      <div className="field-err">{errors.name}</div>
                    </div>
                    <div className={`field${errors.email ? ' err' : ''}`}>
                      <label htmlFor="f-email">Email</label>
                      <input id="f-email" type="email" placeholder="you@email.com" value={data.email} onChange={set('email')} onBlur={blur('email')} />
                      <div className="field-err">{errors.email}</div>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className={`field${errors.phone ? ' err' : ''}`}>
                      <label htmlFor="f-phone">Phone <span style={{ textTransform: 'none', letterSpacing: 0, color: 'var(--paper-mute)' }}>(optional)</span></label>
                      <input id="f-phone" type="tel" placeholder="+44…" value={data.phone} onChange={set('phone')} onBlur={blur('phone')} />
                      <div className="field-err">{errors.phone}</div>
                    </div>
                    <div className="field">
                      <label htmlFor="f-pkg">Package of interest</label>
                      <select id="f-pkg" value={data.pkg} onChange={set('pkg')}>
                        <option>The Signature — 12 Months</option>
                        <option>The Classic — 6 Months</option>
                        <option>The Sprint — 3 Months</option>
                        <option>Custom / not sure yet</option>
                      </select>
                      <div className="field-err" />
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="f-date">Wedding date <span style={{ textTransform: 'none', letterSpacing: 0, color: 'var(--paper-mute)' }}>(if set)</span></label>
                    <input id="f-date" type="date" value={data.wdate} onChange={set('wdate')} />
                    <div className="field-err" />
                  </div>
                  <div className="field">
                    <label htmlFor="f-msg">Tell us about your goals</label>
                    <textarea id="f-msg" placeholder="Where you're starting from, what you'd love to achieve…" value={data.message} onChange={set('message')} />
                    <div className="field-err" />
                  </div>
                  <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
                    Request Your Consultation <span className="arr">&rarr;</span>
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </AnimatedSection>
      </div>
    </section>
  )
}
