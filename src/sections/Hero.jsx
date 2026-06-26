import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import mansi from '../assets/mansi.jpeg'
import { Reveal } from '../components/UI'

const roles = ['Software Developer', 'Data Analyst', 'Problem Solver']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [visibleChars, setVisibleChars] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const currentRole = roles[roleIndex]

  useEffect(() => {
    const isComplete = visibleChars === currentRole.length
    const isEmpty = visibleChars === 0
    const delay = deleting ? 42 : isComplete ? 1100 : 72

    const timer = window.setTimeout(() => {
      if (!deleting && isComplete) {
        setDeleting(true)
        return
      }

      if (deleting && isEmpty) {
        setDeleting(false)
        setRoleIndex(index => (index + 1) % roles.length)
        return
      }

      setVisibleChars(count => count + (deleting ? -1 : 1))
    }, delay)

    return () => window.clearTimeout(timer)
  }, [currentRole, deleting, visibleChars])

  return (
    <section className="hero" id="home">
      <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
      <div className="dot-grid" />
      <Reveal className="hero-copy">
        <div className="status"><i /> Open to meaningful opportunities</div>
        <p className="hero-kicker">Hello, I am</p>
        <h1>Mansi <span>Gupta.</span></h1>
        <div className="role-line"><span>I build as a</span><strong>MCA Student / {currentRole.slice(0, visibleChars)}<i aria-hidden="true" /></strong></div>
        <p className="hero-text">Turning complex problems into thoughtful software and clear data stories. Currently pursuing MCA at NIT Kurukshetra.</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={18} /></a>
          <a className="button ghost" href="#contact">Let's connect</a>
        </div>
        <div className="socials">
          <span>Find me online</span>
          <a href="https://github.com/guptamansi27" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
          <a href="mailto:mansigupta5512@gmail.com" aria-label="Email"><Mail size={19} /></a>
          <a href="https://www.linkedin.com/in/mansi-gupta-803379253" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
        </div>
      </Reveal>
      <Reveal className="hero-visual" delay={160}>
        <div className="portrait-frame">
          <div className="portrait-tag tag-top"><span>01</span> Data-driven</div>
          <img src={mansi} alt="Mansi Gupta" />
          <div className="portrait-tag tag-bottom"><span>9.70</span> MCA SGPA</div>
        </div>
      </Reveal>
      <a className="scroll-cue" href="#about"><span>Scroll to discover</span><ArrowDown size={17} /></a>
    </section>
  )
}
