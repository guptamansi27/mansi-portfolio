import { useEffect, useState } from 'react'
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react'
import Navbar from './components/Navbar'
import { Reveal, SectionHeading } from './components/UI'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Journey from './sections/Journey'

function Contact() {
  const [status, setStatus] = useState('idle')
  const [formMessage, setFormMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = Object.fromEntries(new FormData(form))
    setStatus('loading')
    setFormMessage('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      })
      const data = await response.json()
      if (!response.ok || !data.success) throw new Error(data.message || 'Web3Forms rejected the submission.')
      form.reset()
      setStatus('success')
      setFormMessage(data.message || 'Message sent. Thank you!')
    } catch (error) {
      setStatus('error')
      setFormMessage(error.message || 'The message could not be sent. Please email me directly.')
    }

    window.setTimeout(() => {
      setStatus('idle')
      setFormMessage('')
    }, 8000)
  }

  return (
    <section id="contact">
      <SectionHeading eyebrow="Contact" title={<>Have a challenge?<br /><span>Let's solve it together.</span></>} text="I am always interested in thoughtful projects, learning opportunities, and good conversations." />
      <div className="contact-grid">
        <Reveal className="contact-details">
          <p>Reach out directly</p>
          <a href="mailto:mansigupta5512@gmail.com"><Mail /><span><small>Email</small>mansigupta5512@gmail.com</span><ArrowUpRight /></a>
          <a href="https://github.com/guptamansi27" target="_blank" rel="noreferrer"><Github /><span><small>GitHub</small>guptamansi27</span><ArrowUpRight /></a>
          <div className="availability"><i /><span><b>Available for opportunities</b>Typically replies within 24 hours</span></div>
        </Reveal>
        <Reveal delay={120}>
          <form onSubmit={handleSubmit}>
            <input type="hidden" name="access_key" value="6e7f3930-bf14-47fb-97e5-d6188b5406b1" />
            <input type="hidden" name="from_name" value="Mansi Gupta Portfolio" />
            <input type="hidden" name="replyto" value="mansigupta5512@gmail.com" />
            <input type="checkbox" name="botcheck" className="form-botcheck" tabIndex="-1" autoComplete="off" />
            <div className="form-row">
              <label>Name<input name="name" required placeholder="Your name" /></label>
              <label>Email<input name="email" type="email" required placeholder="you@example.com" /></label>
            </div>
            <label>Subject<input name="subject" required placeholder="What is this about?" /></label>
            <label>Message<textarea name="message" required rows="5" placeholder="Tell me a little about your idea..." /></label>
            <button type="submit" className="button primary" disabled={status === 'loading'}>
              {status === 'loading' ? 'Sending...' : <>Send message <Send size={17} /></>}
            </button>
            {status === 'success' && <div className="toast success" role="status">{formMessage}</div>}
            {status === 'error' && <div className="toast error" role="alert">{formMessage}</div>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}

export default function App() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let frame = 0
    const update = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight
        setProgress(maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0)
        frame = 0
      })
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div className="progress" style={{ width: `${progress}%` }} />
      <Navbar />
      <main>
        <Hero /><About />
        <Skills /><Projects /><Journey /><Contact />
      </main>
      <footer>
        <a className="logo" href="#home" aria-label="Mansi Gupta home">MG<span>.</span></a>
        <p>Designed & Developed with love by Mansi Gupta</p>
        <div className="footer-socials" aria-label="Social links">
          <a href="https://github.com/guptamansi27" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href="mailto:mansigupta5512@gmail.com" aria-label="Email"><Mail size={17} /></a>
          <a href="https://www.linkedin.com/in/mansi-gupta-803379253" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
        </div>
        <span>&copy; 2026</span>
        <a className="back-top" href="#home" aria-label="Back to top"><ArrowUp /></a>
      </footer>
    </>
  )
}
