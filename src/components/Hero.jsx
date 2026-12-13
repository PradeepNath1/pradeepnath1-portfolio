import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Code2 } from 'lucide-react'
import { profile } from '../data'
import Scene3D from './Scene3D'

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-grid" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}><span className="pulse-dot" /> OPEN TO LEARNING & COLLABORATION</motion.div>
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>HELLO, WORLD! I'M</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>Pradeep <span>Nath.</span></motion.h1>
          <motion.h2 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>Computer Engineer <i>+</i> Developer</motion.h2>
          <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>{profile.intro}</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-ghost" href="#contact">Get in touch</a>
          </motion.div>
          <div className="hero-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a><span><Code2 size={17} /> {profile.location}</span></div>
        </div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }}>
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          <Scene3D />
          <div className="floating-code code-top"><span>const</span> future = <b>"build"</b>;</div>
          <div className="floating-code code-bottom"><span>status:</span> <b>creating...</b></div>
          <div className="visual-index">FIG. 01 <span>— DIGITAL ENGINEER</span></div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
    </section>
  )
}
