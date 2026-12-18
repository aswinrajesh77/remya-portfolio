import { Mail, MessageCircle, Instagram, Linkedin, Youtube } from 'lucide-react'
import SectionTitle from '../components/SectionTitle.jsx'
import Button from '../components/Button.jsx'
import { data } from '../data/portfolioData.js'
export default function Contact() {
  const i = data.images.contact
  const s = [[data.instagram, 'Instagram', Instagram], [data.linkedin, 'LinkedIn', Linkedin], [data.youtube, 'YouTube', Youtube]].filter((x) => x[0])
  return (<section id="contact" className="sec"><div className="wrap about">
    <div className="reveal"><SectionTitle>Let's Work Together</SectionTitle>
      <p className="body">Email: <a href={`mailto:${data.email}`}>{data.email}</a></p>
      <p className="body">WhatsApp: <a href={data.whatsappLink} target="_blank" rel="noopener noreferrer">{data.whatsappDisplay}</a></p>
      <div className="btns"><Button href={`mailto:${data.email}`}><Mail size={18} /> Email me</Button><Button href={data.whatsappLink} external variant="ghost"><MessageCircle size={18} /> WhatsApp</Button></div>
      <div className="social">{s.map(([u, l, I]) => <a key={l} href={u} target="_blank" rel="noopener noreferrer" aria-label={l}><I size={22} /></a>)}</div>
    </div>
    <div className="frame reveal"><img loading="lazy" src={i.src} srcSet={i.srcSet} sizes="(max-width:800px) 90vw, 420px" alt="Remya R smiling over her shoulder against a soft curtain" /></div>
  </div></section>)
}
