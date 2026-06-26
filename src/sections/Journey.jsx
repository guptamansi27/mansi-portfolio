import { Award, CheckCircle2 } from 'lucide-react'
import { certificates, education, leadership } from '../data/content'
import { Reveal, SectionHeading } from '../components/UI'

export default function Journey() {
  return (
    <section id="journey" className="section-tinted">
      <SectionHeading eyebrow="Journey" title={<>Learning, leading,<br /><span>and showing up.</span></>} />
      <div className="journey-grid">
        <div>
          <h3 className="column-title">Education</h3>
          <div className="timeline">
            {education.map((item, index) => <Reveal className="timeline-item" delay={index * 70} key={item.title}><span className="timeline-dot" /><small>{item.year}</small><h4>{item.title}</h4><p>{item.place}</p><b>{item.score}</b></Reveal>)}
          </div>
        </div>
        <div>
          <h3 className="column-title">Leadership & community</h3>
          <div className="leadership-list">
            {leadership.map((item, index) => <Reveal className="leadership-card" delay={index * 70} key={item.title + item.place}><CheckCircle2 /><div><small>{item.date}</small><h4>{item.title}</h4><b>{item.place}</b><p>{item.text}</p></div></Reveal>)}
          </div>
        </div>
      </div>
      <div className="credentials-section">
        <div>
          <h3 className="column-title">Certifications & recognition</h3>
          <Reveal className="awards">
            <Award /><div><span>Proud of</span><p>AIR 597 in NIMCET 2025.</p></div>
          </Reveal>
        </div>
        <div className="credentials-list">
          {certificates.map((item, index) => (
            <Reveal className="credential-card" delay={index * 45} key={item.title + item.issuer}>
              <Award />
              <div>
                <h4>{item.title}</h4>
                <p>{item.issuer}</p>
                <small>{item.date}</small>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
