'use client'

import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import AnimatedSection from './AnimatedSection'

interface Reco { title: string; text: string }

function recommend(days: number): Reco {
  if (days >= 300) return { title: 'The Signature — 12 Months', text: 'You have the runway for a complete transformation. Build serious strength, dial in nutrition and arrive at your best.' }
  if (days >= 150) return { title: 'The Classic — 6 Months', text: 'A focused half-year to reshape, lean down and walk in with real presence.' }
  if (days >= 60)  return { title: 'The Sprint — 3 Months', text: 'Tight but powerful. We sharpen your physique and confidence fast for the big day.' }
  return { title: 'Bespoke Intensive', text: "Under two months out — let's talk. We'll craft a high-intensity bespoke plan around your date." }
}

export default function Countdown() {
  const [days, setDays] = useState<number | null>(null)
  const [reco, setReco] = useState<Reco | null>(null)

  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split('T')[0]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const target = new Date(e.target.value + 'T00:00:00')
    const now = new Date()
    now.setHours(0, 0, 0, 0)
    const d = Math.round((target.getTime() - now.getTime()) / 86400000)
    if (isNaN(d) || d < 0) return
    setDays(d)
    setReco(recommend(d))
  }

  return (
    <section className="section-pad bg-900" id="countdown">
      <div className="wrap cd">
        <AnimatedSection>
          <span className="eyebrow">Count Down to the Aisle</span>
          <h2 className="display" style={{ fontSize: 'clamp(2.4rem,5vw,4rem)', margin: '20px 0 18px' }}>
            When&apos;s the<br />big day?
          </h2>
          <p className="text-dim measure">
            Tell us your wedding date and we&apos;ll show you exactly how much time we have — and the programme built for your window.
          </p>
          <a href="#enquire" className="link-gold" style={{ marginTop: '30px', display: 'inline-flex' }}>
            Prefer to talk it through? <span className="arr">&rarr;</span>
          </a>
        </AnimatedSection>
        <AnimatedSection delay={0.12}>
          <div className="cd-card">
            <div className="cd-input-row">
              <label htmlFor="weddingDate">Your wedding date</label>
              <input
                type="date"
                id="weddingDate"
                className="cd-date"
                min={minDate}
                onChange={handleChange}
              />
            </div>
            <AnimatePresence mode="wait">
              {days === null ? (
                <motion.p
                  key="prompt"
                  className="cd-prompt"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  Pick a date to reveal your countdown…
                </motion.p>
              ) : (
                <motion.div
                  key="result"
                  className="cd-result"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="cd-days">
                    <span className="n gold-grad">{days.toLocaleString()}</span>
                    <span className="u">Days<br />to go</span>
                  </div>
                  {reco && (
                    <div className="cd-reco">
                      <div className="rt">{reco.title}</div>
                      <p>{reco.text}</p>
                      <a href="#enquire" className="btn btn-gold" style={{ marginTop: '22px', display: 'inline-flex' }}>
                        Start this plan <span className="arr">&rarr;</span>
                      </a>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
