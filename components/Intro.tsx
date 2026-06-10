import AnimatedSection from './AnimatedSection'

export default function Intro() {
  return (
    <section className="section-pad bg-850" id="about">
      <div className="wrap intro-grid">
        <AnimatedSection>
          <span className="eyebrow">The Promise</span>
          <p className="intro-statement" style={{ marginTop: '24px' }}>
            A wedding is the most photographed day of your life. We make sure you walk in with{' '}
            <em>strength, confidence and presence</em> — and look every bit the part.
          </p>
          <div className="sig-block">
            <span className="sig">Omar Ahmad</span>
            <div>
              <hr className="gold-rule" style={{ marginBottom: '10px' }} />
              <span className="role">Founder &amp; Lifestyle Coach</span>
            </div>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.12}>
          <p className="text-dim" style={{ fontSize: '1.08rem' }}>
            At Grooms Get Ready, our elite coaches are here to get you in peak shape for your big day.
            A truly bespoke service — covering training, nutrition and complete lifestyle support —
            designed around your schedule, your body and your goals.
          </p>
          <p className="text-mute" style={{ marginTop: '20px' }}>
            No crowded gyms. No generic plans. Just a focused, private programme that fits the way
            you live and delivers when it matters most.
          </p>
          <a href="#about" className="link-gold" style={{ marginTop: '30px', display: 'inline-flex' }}>
            Meet your coach <span className="arr">&rarr;</span>
          </a>
        </AnimatedSection>
      </div>
      <div className="wrap">
        <div className="pillars">
          <AnimatedSection className="pillar">
            <span className="pn">01</span>
            <h3>Strength</h3>
            <p>Build a powerful, capable physique through training designed for real, lasting results.</p>
          </AnimatedSection>
          <AnimatedSection delay={0.08} className="pillar">
            <span className="pn">02</span>
            <h3>Confidence</h3>
            <p>Walk taller. The discipline of training reshapes how you carry yourself, on the day and beyond.</p>
          </AnimatedSection>
          <AnimatedSection delay={0.16} className="pillar">
            <span className="pn">03</span>
            <h3>Presence</h3>
            <p>Look sharp in the suit, feel ready in the moment, and command the room when all eyes are on you.</p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
