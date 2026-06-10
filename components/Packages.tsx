'use client'

import { motion } from 'motion/react'
import AnimatedSection from './AnimatedSection'

const tiers = [
  {
    cls: 'gold',
    badge: 'Most Complete',
    tier: 'Gold Tier',
    name: 'The Signature',
    duration: '12 Months',
    desc: 'The complete transformation. The time and depth to build serious strength, master habits and peak perfectly for the day.',
  },
  {
    cls: 'silver',
    badge: null,
    tier: 'Silver Tier',
    name: 'The Classic',
    duration: '6 Months',
    desc: 'A focused half-year to reshape, lean down and walk in with real, visible presence.',
  },
  {
    cls: 'bronze',
    badge: null,
    tier: 'Bronze Tier',
    name: 'The Sprint',
    duration: '3 Months',
    desc: 'Tight but powerful. We sharpen your physique and confidence fast, right up to the big day.',
  },
]

export default function Packages() {
  return (
    <section className="section-pad" id="packages">
      <div className="wrap">
        <AnimatedSection className="center" style={{ maxWidth: '660px', marginInline: 'auto' }}>
          <span className="eyebrow center no-rule" style={{ justifyContent: 'center' }}>Choose Your Package</span>
          <h2 className="display" style={{ fontSize: 'clamp(2.4rem,5vw,4rem)', marginTop: '18px' }}>
            Different packages.<br />Same commitment.
          </h2>
          <p className="text-mute" style={{ marginTop: '18px' }}>
            One goal — your best day. Every tier carries the full programme; the difference is how much runway you have.
          </p>
        </AnimatedSection>
        <div className="pkgs">
          {tiers.map((t, i) => (
            <AnimatedSection key={t.cls} delay={i * 0.08} className={`pkg ${t.cls}`}>
              <motion.div
                style={{ position: 'absolute', inset: 0, borderRadius: 5 }}
                whileHover={{ boxShadow: '0 30px 60px -20px rgba(0,0,0,0.5)' }}
                transition={{ duration: 0.5 }}
              />
              <motion.div
                style={{ position: 'absolute', inset: 0, borderRadius: 5 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
              <span className="metal-bar" />
              {t.badge && <span className="badge">{t.badge}</span>}
              <span className="tier">{t.tier}</span>
              <h3>{t.name}</h3>
              <span className="dur">{t.duration}</span>
              <p className="pdesc">{t.desc}</p>
              <a href="#enquire" className="link-gold">Explore <span className="arr">&rarr;</span></a>
            </AnimatedSection>
          ))}
        </div>
        <AnimatedSection delay={0.1} className="center text-mute" style={{ marginTop: '40px', fontStyle: 'italic', fontFamily: 'var(--font-cormorant)', fontSize: '1.3rem' }}>
          Custom packages available — built entirely around your date.
        </AnimatedSection>
      </div>
    </section>
  )
}
