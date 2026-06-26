import { Code2, Database, Lightbulb, MapPin } from 'lucide-react'
import mansi from '../assets/mansi.jpeg'
import { achievements } from '../data/content'
import { Counter, Reveal, SectionHeading } from '../components/UI'

export default function About() {
  return (
    <>
      <section id="about">
        <SectionHeading eyebrow="About" title={<>Curious mind.<br /><span>Intentional builder.</span></>} />
        <div className="about-grid">
          <Reveal className="about-image">
            <img src={mansi} alt="Mansi Gupta, software developer" loading="lazy" />
            <div className="location"><MapPin size={16} /> Kurukshetra, India</div>
          </Reveal>
          <Reveal className="about-copy" delay={100}>
            <p className="lead">I am an MCA student at NIT Kurukshetra with a passion for software development, data analytics, and building scalable applications.</p>
            <p>I enjoy leading technical projects where code and data meet. From cybersecurity analytics to optimization systems, I focus on turning information into decisions and ideas into useful products.</p>
            <div className="principles">
              <div><Code2 /><span><b>Build</b>Useful, polished software</span></div>
              <div><Database /><span><b>Analyze</b>Find meaning in data</span></div>
              <div><Lightbulb /><span><b>Solve</b>Think clearly, iterate fast</span></div>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="stats-band" aria-label="Highlights">
        {achievements.map((item, index) => (
          <Reveal className="stat" delay={index * 80} key={item.label}>
            <strong><Counter value={item.value} suffix={item.suffix} /></strong>
            <span>{item.label}</span><small>{item.detail}</small>
          </Reveal>
        ))}
      </section>
    </>
  )
}
