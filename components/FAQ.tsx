'use client'

import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import AnimatedSection from './AnimatedSection'

const faqs = [
  {
    q: 'How far ahead of the wedding should I start?',
    a: "The earlier the better — twelve months gives us room for a complete transformation, but we've delivered remarkable results in as little as three. Tell us your date and we'll recommend the right window.",
  },
  {
    q: 'Do I need to be experienced in the gym?',
    a: "Not at all. Every programme is built from where you are today. Whether you've never trained or you're a regular, the plan is bespoke to your level, body and goals.",
  },
  {
    q: "What's actually included in a package?",
    a: 'Every tier includes coached sessions, a tailored nutrition plan, personalised workouts, 24/7 access to your coach, stress-management support, weekly accountability, gym membership and online coaching. The tiers differ only in duration.',
  },
  {
    q: 'Is the nutrition plan restrictive?',
    a: "No. Your plan is designed around your lifestyle, tastes and schedule — including the events, dinners and celebrations that come with a wedding. It's sustainable by design.",
  },
  {
    q: 'Can you build a custom package?',
    a: "Absolutely. Custom packages are available and common — if your date or goals don't fit neatly into a tier, we'll craft something entirely around you.",
  },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  const toggle = (i: number) => setOpenIdx((prev) => (prev === i ? null : i))

  return (
    <section className="section-pad" id="faq">
      <div className="wrap">
        <AnimatedSection className="center" style={{ maxWidth: '600px', marginInline: 'auto' }}>
          <span className="eyebrow center no-rule" style={{ justifyContent: 'center' }}>Questions</span>
          <h2 className="display" style={{ fontSize: 'clamp(2.4rem,5vw,4rem)', marginTop: '18px' }}>
            Good to know
          </h2>
        </AnimatedSection>
        <div className="faq">
          {faqs.map((item, i) => {
            const isOpen = openIdx === i
            return (
              <AnimatedSection key={i} delay={i * 0.05} className={`faq-item${isOpen ? ' open' : ''}`}>
                <button className="faq-q" onClick={() => toggle(i)}>
                  {item.q}
                  <span className="faq-icon" />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p>{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
