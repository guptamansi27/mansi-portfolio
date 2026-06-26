import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems } from '../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
      const sections = ['home', ...navItems].map(id => document.getElementById(id)).filter(Boolean)
      const current = sections.findLast(section => section.getBoundingClientRect().top <= 160)
      if (current) setActive(current.id)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a className="logo" href="#home" aria-label="Mansi Gupta home" onClick={() => setOpen(false)}>MG<span>.</span></a>
      <nav id="primary-navigation" className={open ? 'open' : ''} aria-label="Primary navigation">
        {navItems.map(item => <a key={item} className={active === item ? 'active' : ''} href={`#${item}`} onClick={() => setOpen(false)}>{item}</a>)}
      </nav>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} aria-controls="primary-navigation">{open ? <X /> : <Menu />}</button>
    </header>
  )
}
