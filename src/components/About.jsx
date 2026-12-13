import { motion } from 'framer-motion'
import { ArrowUpRight, Compass, Lightbulb, Layers3 } from 'lucide-react'
import { profile } from '../data'
import SectionHeading from './SectionHeading'

const values = [
  { icon: Compass, title: 'Curiosity first', text: 'Always exploring how technology works and where it can make a difference.' },
  { icon: Lightbulb, title: 'Build with purpose', text: 'Turning ideas into useful, understandable and maintainable digital solutions.' },
  { icon: Layers3, title: 'Think across disciplines', text: 'Bringing engineering, design and collaboration together.' },
]

export default function About() {
  return (
    <section className="section section-light" id="about"><div className="container">
      <SectionHeading index="01" kicker="A LITTLE ABOUT ME" title={<>Engineering mindset.<br /><em>Creative execution.</em></>} description="A little context about the person behind the projects." />
      <div className="about-layout">
        <motion.div className="about-main" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="about-label"><span className="tiny-square" /> PROFILE / 001</div>
          <p className="about-lead">{profile.about}</p>
          <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={16} /></a>
        </motion.div>
        <div className="value-list">{values.map(({ icon: Icon, title, text }, i) => <motion.div className="value-item" key={title} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}><div className="value-icon"><Icon size={20} /></div><div><h3>{title}</h3><p>{text}</p></div></motion.div>)}</div>
      </div>
      <div className="about-strip"><span>BASED IN <b>{profile.location.toUpperCase()}</b></span><span>FOCUSED ON <b>SOFTWARE · DESIGN · INNOVATION</b></span><span>DRIVEN BY <b>CONTINUOUS LEARNING</b></span></div>
    </div></section>
  )
}
