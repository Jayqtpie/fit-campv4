'use client'

import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { useRef } from 'react'

const HEADLINE = [
  { text: 'Grooms', lineBreak: true, italic: false },
  { text: 'Get', lineBreak: false, italic: false },
  { text: 'Ready', lineBreak: false, italic: true },
]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])

  return (
    <header className="hero" ref={ref}>
      <motion.div className="hero-bg" style={reduced ? undefined : { y: bgY }}>
        <div className="ph hero-ph" data-label="Hero — groom / training shot, dark & cinematic" />
        <video autoPlay loop muted playsInline className="hero-video" aria-hidden="true">
          <source src="/hero.mp4" type="video/mp4" />
        </video>
      </motion.div>

      <div className="hero-scrim" />

      <div className="wrap hero-inner">
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          Bespoke Wedding Fitness
        </motion.span>

        <h1 className="hero-h1" aria-label="Grooms Get Ready">
          {HEADLINE.map((word, i) => (
            <span key={word.text}>
              <span className="word-wrap">
                <motion.span
                  style={{ display: 'inline-block' }}
                  initial={reduced ? {} : { y: '105%', skewY: 4 }}
                  animate={reduced ? {} : { y: 0, skewY: 0 }}
                  transition={{ duration: 0.85, delay: 0.32 + i * 0.16, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word.italic ? <em>{word.text}</em> : word.text}
                </motion.span>
              </span>
              {word.lineBreak ? <br /> : i < HEADLINE.length - 1 ? ' ' : null}
            </span>
          ))}
        </h1>

        <motion.p
          className="hero-sub-serif"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.82, ease: 'easeOut' }}
        >
          Look sharp. Feel ready. Perform at your best.
        </motion.p>

        <motion.p
          className="lede"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.96, ease: 'easeOut' }}
        >
          Elite, one-to-one coaching that gets you in peak shape for the biggest day of your life —
          training, nutrition and full support, built entirely around you.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: 'easeOut' }}
        >
          <a href="#enquire" className="btn btn-gold">
            Begin Your Transformation <span className="arr">&rarr;</span>
          </a>
          <a href="#packages" className="btn btn-ghost">View Packages</a>
        </motion.div>
      </div>

      <motion.div
        className="hero-meta"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
      >
        <span className="num gold-grad">100%</span>
        <span className="lbl">Bespoke to you</span>
      </motion.div>

      <div className="scroll-cue">
        <span className="ln" />
      </div>
    </header>
  )
}
