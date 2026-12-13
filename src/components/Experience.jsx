import { motion } from 'framer-motion'
import { ArrowUpRight, Award, Users } from 'lucide-react'
import { experience } from '../data'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section className="section section-dark" id="experience"><div className="container">
      <SectionHeading index="04" kicker="THE JOURNEY" title={<>Experience & <em>leadership.</em></>} description="Learning through teamwork, responsibility and hands-on contribution." />
      <div className="timeline">{experience.map((item, i) => <motion.article className="timeline-item" key={item.role} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}><div className="timeline-marker">{i === 0 ? <Users size={17} /> : <Award size={17} />}</div><div className="timeline-content"><div className="timeline-period">{item.period}</div><h3>{item.role}</h3><h4>{item.organization}</h4><p>{item.description}</p></div><span className="timeline-count">0{i + 1}</span></motion.article>)}</div>
      <div className="journey-note"><span className="pulse-dot" /> Interested in meaningful collaboration, open-source projects and opportunities to learn.</div>
    </div></section>
  )
}
