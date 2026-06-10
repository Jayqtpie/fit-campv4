import AnimatedSection from './AnimatedSection'

const steps = [
  { idx: '01', title: 'Consultation', body: 'We learn your date, your goals and your lifestyle — then design a plan that fits all three.' },
  { idx: '02', title: 'The Blueprint', body: "Your bespoke training and nutrition plan is built around your body, schedule and the suit you'll wear." },
  { idx: '03', title: 'The Work', body: 'Coached sessions, 24/7 support and weekly accountability keep you consistent and moving forward.' },
  { idx: '04', title: 'The Big Day', body: 'You arrive at your peak — sharp, strong and entirely ready to perform at your best.' },
]

export default function Journey() {
  return (
    <section className="section-pad" id="how">
      <div className="wrap">
        <AnimatedSection className="center" style={{ maxWidth: '640px', marginInline: 'auto' }}>
          <span className="eyebrow center no-rule" style={{ justifyContent: 'center' }}>The Journey to Your Big Day</span>
          <h2 className="display" style={{ fontSize: 'clamp(2.4rem,5vw,4rem)', marginTop: '18px' }}>
            A clear path, expertly guided
          </h2>
          <p className="text-mute" style={{ marginTop: '18px' }}>
            From the first conversation to the final fitting, every step is mapped, measured and built around your date.
          </p>
        </AnimatedSection>
        <div className="journey" style={{ marginTop: '64px' }}>
          {steps.map((s, i) => (
            <AnimatedSection key={s.idx} delay={i * 0.09} className="step">
              <span className="sidx">{s.idx}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
