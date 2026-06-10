'use client'

import { useRef, useState, useCallback } from 'react'
import AnimatedSection from './AnimatedSection'

function BeforeAfter() {
  const [pct, setPct] = useState(50)
  const [dragging, setDragging] = useState(false)
  const baRef = useRef<HTMLDivElement>(null)

  const setPos = useCallback((clientX: number) => {
    if (!baRef.current) return
    const r = baRef.current.getBoundingClientRect()
    const p = Math.max(2, Math.min(98, ((clientX - r.left) / r.width) * 100))
    setPct(p)
  }, [])

  return (
    <div
      ref={baRef}
      className="ba"
      onMouseDown={(e) => { setDragging(true); setPos(e.clientX) }}
      onMouseMove={(e) => { if (dragging) setPos(e.clientX) }}
      onMouseUp={() => setDragging(false)}
      onMouseLeave={() => setDragging(false)}
      onTouchStart={(e) => { setDragging(true); setPos(e.touches[0].clientX) }}
      onTouchMove={(e) => { if (dragging) setPos(e.touches[0].clientX) }}
      onTouchEnd={() => setDragging(false)}
      onClick={(e) => setPos(e.clientX)}
    >
      <div className="ph" style={{ position: 'absolute', inset: 0 }} data-label="AFTER — wedding-day physique" />
      <div className="ba-after" style={{ width: `${pct}%` }}>
        <div className="ph" style={{ position: 'absolute', inset: 0 }} data-label="BEFORE — start of programme" />
      </div>
      <span className="ba-tag after">After</span>
      <span className="ba-tag before">Before</span>
      <div className="ba-handle" style={{ left: `${pct}%` }}>
        <span className="ba-knob">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </span>
      </div>
    </div>
  )
}

export default function Results() {
  return (
    <section className="section-pad bg-900" id="results">
      <div className="wrap">
        <AnimatedSection className="center" style={{ maxWidth: '640px', marginInline: 'auto' }}>
          <span className="eyebrow center no-rule" style={{ justifyContent: 'center' }}>Real Results</span>
          <h2 className="display" style={{ fontSize: 'clamp(2.4rem,5vw,4rem)', marginTop: '18px' }}>
            Grooms, transformed
          </h2>
          <p className="text-mute" style={{ marginTop: '18px' }}>
            Drag to reveal the before &amp; after. Real clients, real timelines, real wedding days.
          </p>
        </AnimatedSection>
        <div className="ba-grid">
          <AnimatedSection><BeforeAfter /></AnimatedSection>
          <AnimatedSection delay={0.1}><BeforeAfter /></AnimatedSection>
        </div>
      </div>
    </section>
  )
}
