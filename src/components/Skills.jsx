import { motion } from 'framer-motion'
import { Braces, Monitor, Database, Wrench } from 'lucide-react'
import { skills } from '../data'
import SectionHeading from './SectionHeading'

const icons = [Braces, Monitor, Database, Wrench]

export default function Skills() {
  return (
    <section className="section section-dark" id="skills"><div className="container">
      <SectionHeading index="02" kicker="MY TOOLKIT" title={<>Skills & <em>technologies.</em></>} description="Tools and concepts I work with, learn and apply across projects." />
      <div className="skills-grid">{skills.map((group, i) => { const Icon = icons[i]; return <motion.article className="skill-card" key={group.category} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}><div className="skill-card-top"><span className="skill-icon"><Icon size={21} /></span><span className="mono">0{i + 1} / 04</span></div><h3>{group.category}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></motion.article> })}</div>
      <p className="skills-note"><span className="pulse-dot" /> Skills are a living toolkit — continuously learning, practicing and improving.</p>
    </div></section>
  )
}
