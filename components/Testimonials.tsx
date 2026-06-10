import AnimatedSection from './AnimatedSection'

const testimonials = [
  {
    quote: "I'd never trained seriously in my life. Six months with Omar and I walked into my wedding feeling like the best version of myself.",
    name: 'James & Priya',
    detail: 'The Classic · Married June 2025',
  },
  {
    quote: "The suit fitting was a different experience entirely. The nutrition side was the part I never could've done alone.",
    name: 'Daniel R.',
    detail: 'The Signature · Married Sept 2025',
  },
  {
    quote: "Three months, no excuses. The accountability is what made it work — Omar simply doesn't let you drift.",
    name: 'Marcus T.',
    detail: 'The Sprint · Married April 2026',
  },
]

export default function Testimonials() {
  return (
    <section className="section-pad bg-850">
      <div className="wrap">
        <AnimatedSection className="center" style={{ maxWidth: '600px', marginInline: 'auto' }}>
          <span className="eyebrow center no-rule" style={{ justifyContent: 'center' }}>Success Stories</span>
          <h2 className="display" style={{ fontSize: 'clamp(2.4rem,5vw,4rem)', marginTop: '18px' }}>
            In their words
          </h2>
        </AnimatedSection>
        <div className="quotes">
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.1} className="quote">
              <span className="mark">&ldquo;</span>
              <div className="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <blockquote>{t.quote}</blockquote>
              <div className="who">
                <div className="ph av" data-label="" />
                <div>
                  <div className="nm">{t.name}</div>
                  <div className="det">{t.detail}</div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
