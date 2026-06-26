import { Braces, ChartNoAxesCombined, Database, Wrench } from 'lucide-react'
import { skills } from '../data/content'
import { Reveal, SectionHeading } from '../components/UI'

const icons = [Braces, ChartNoAxesCombined, Database, Wrench]

export default function Skills() {
  return (
    <section id="skills" className="section-tinted">
      <SectionHeading eyebrow="Expertise" title={<>Tools I use to turn<br /><span>ideas into impact.</span></>} text="A growing toolkit shaped by projects, curiosity, and consistent practice." />
      <div className="skills-grid">
        {skills.map((group, index) => {
          const Icon = icons[index]
          return <Reveal className="skill-card" delay={index * 80} key={group.title}><Icon /><h3>{group.title}</h3><div>{group.items.map(item => <span key={item}>{item}</span>)}</div></Reveal>
        })}
      </div>
    </section>
  )
}
