import { ArrowUpRight, Github } from 'lucide-react'
import { projects } from '../data/content'
import { Reveal, SectionHeading } from '../components/UI'

export default function Projects() {
  return (
    <section id="projects">
      <SectionHeading eyebrow="Selected work" title={<>Projects with purpose,<br /><span>built with curiosity.</span></>} />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal className={`project-card ${project.accent}`} delay={index * 100} key={project.title}>
            <div className="project-top"><span>{project.number}</span>{project.role && <b>{project.role}</b>}</div>
            <div className={`project-art ${project.image ? 'has-image' : ''}`}>
              {project.image
                ? <img src={project.image} alt={`${project.title} interface preview`} loading="lazy" />
                : <><div className="art-orbit" /><div className="art-bars">{[1,2,3,4,5,6].map(n => <i key={n} />)}</div></>}
            </div>
            <h3>{project.title}</h3><p>{project.description}</p>
            <div className="tech-list">{project.tech.map(tech => <span key={tech}>{tech}</span>)}</div>
            <div className="project-links">
              {/* Replace GitHub repository link later */}
              <a href={project.github || '#'} onClick={project.github ? undefined : event => event.preventDefault()} target={project.github ? '_blank' : undefined} rel={project.github ? 'noreferrer' : undefined}><Github size={17} /> Code</a>
              {project.live
                ? <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16} /></a>
                : <button disabled>Live demo <ArrowUpRight size={16} /></button>}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
