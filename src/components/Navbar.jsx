import { useState } from 'react'
import { Menu, X, Terminal } from 'lucide-react'
import { profile } from '../data'

const links = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience'], ['Contact', '#contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <a href="#home" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">P<span>N</span></span><span>{profile.handle}<small>ENGINEERING PORTFOLIO</small></span></a>
        <div className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let's talk <span>↗</span></a>
        </div>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      </nav>
    </header>
  )
}
