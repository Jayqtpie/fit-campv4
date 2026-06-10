import AnimatedSection from './AnimatedSection'
import { Dumbbell, Leaf, FileText, Clock, MapPin, Users, Package, Monitor } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface IncItem { icon: LucideIcon; title: string; desc: string }

const items: IncItem[] = [
  { icon: Dumbbell,  title: '2–3 Sessions a Week',    desc: 'Effective, focused training that fits around your schedule.' },
  { icon: Leaf,      title: 'Tailored Nutrition',      desc: 'A personalised plan to fuel your goals and your lifestyle.' },
  { icon: FileText,  title: 'Personalised Workouts',   desc: 'Custom programming designed purely around your results.' },
  { icon: Clock,     title: '24/7 Access',              desc: 'Your coach and your plan, always at your fingertips.' },
  { icon: MapPin,    title: 'Stress Management',        desc: 'Tools and techniques to keep you calm, clear and focused.' },
  { icon: Users,     title: 'Accountability',           desc: 'We keep you on track, motivated and consistent throughout.' },
  { icon: Package,   title: 'Membership Included',      desc: 'Gym membership covered — everything you need, in one place.' },
  { icon: Monitor,   title: 'Online Coaching',          desc: 'Support and guidance with you wherever life takes you.' },
]

export default function Includes() {
  return (
    <section className="section-pad bg-850">
      <div className="wrap">
        <AnimatedSection className="center" style={{ maxWidth: '640px', marginInline: 'auto' }}>
          <span className="eyebrow center no-rule" style={{ justifyContent: 'center' }}>Every Package Includes</span>
          <h2 className="display" style={{ fontSize: 'clamp(2.4rem,5vw,4rem)', marginTop: '18px' }}>
            Everything you need to succeed
          </h2>
        </AnimatedSection>
        <div className="includes">
          {items.map(({ icon: Icon, title, desc }, i) => (
            <AnimatedSection key={title} delay={i * 0.06} className="inc">
              <Icon className="ic" strokeWidth={1.3} />
              <h4>{title}</h4>
              <p>{desc}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
