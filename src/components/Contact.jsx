import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail, Send, MapPin, Check } from 'lucide-react'
import { profile } from '../data'
import SectionHeading from './SectionHeading'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [copied, setCopied] = useState(false)
  const valid = form.name.trim() && form.email.trim() && form.message.trim()

  function submit(e) {
    e.preventDefault()
    if (!valid) return
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800) }
    catch { window.location.href = `mailto:${profile.email}` }
  }

  return (
    <section className="section contact-section" id="contact"><div className="container">
      <SectionHeading index="05" kicker="START A CONVERSATION" title={<>Have an idea?<br /><em>Let's build it.</em></>} description="Have a project, opportunity or interesting problem? Send a message." />
      <div className="contact-layout">
        <motion.div className="contact-info" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="contact-intro">Good things happen when curious people work together. I'm always interested in thoughtful conversations and meaningful projects.</p>
          <button className="email-copy" onClick={copyEmail}><Mail size={19} /><span>{profile.email}</span>{copied ? <Check size={17} /> : <ArrowUpRight size={17} />}</button>
          <div className="contact-meta"><span><MapPin size={16} /> {profile.location}</span><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a></div>
        </motion.div>
        <motion.form className="contact-form" onSubmit={submit} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <label>Your name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Name" /></label>
          <label>Your email<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>
          <label>Message<textarea required rows="4" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me a little about your idea..." /></label>
          <button className="button button-primary submit-button" type="submit" disabled={!valid}>Prepare email <Send size={16} /></button>
          <p className="form-note">This opens your default email application; the site does not store form submissions.</p>
        </motion.form>
      </div>
    </div></section>
  )
}
