import { motion } from 'framer-motion'
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react'
import { projects } from '../data'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section className="section section-light" id="projects"><div className="container">
      <SectionHeading index="03" kicker="SELECTED WORK" title={<>Ideas into <em>experiences.</em></>} description="A selection of projects and areas of work. Replace the sample links with the exact repositories and live demos." />
      <div className="projects-grid">{projects.map((project, i) => <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}><div className="project-top"><span className="project-number">{project.number}</span><span className="project-status"><i />{project.status}</span></div><div className="project-art"><div className="art-grid" /><span className="art-symbol">{['K.','L.','C.','M.'][i]}</span><span className="art-caption">PROJECT / {project.number}</span></div><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links"><a href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> Source <ArrowUpRight size={14} /></a>{project.demo ? <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Live demo</a> : <span className="no-demo">Demo link not added</span>}</div></motion.article>)}</div>
    </div></section>
  )
}
