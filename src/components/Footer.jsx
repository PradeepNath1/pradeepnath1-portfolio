import { ArrowUpRight, Github } from 'lucide-react'
import { profile } from '../data'

export default function Footer() {
  return <footer className="footer"><div className="container footer-inner"><a href="#home" className="footer-brand">PN<span>.</span></a><p>Designed & built with curiosity by <b>{profile.name}</b>.</p><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a><span className="copyright">© {new Date().getFullYear()} {profile.handle}</span></div></footer>
}
