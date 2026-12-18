import { Video, PenLine } from 'lucide-react'
import SectionTitle from '../components/SectionTitle.jsx'
import Button from '../components/Button.jsx'
import { data } from '../data/portfolioData.js'
const icons = { Video, PenLine }
export default function Services() {
  return (<section id="services" className="sec alt"><div className="wrap">
    <SectionTitle>How I Can Help</SectionTitle>
    <div className="services">{data.services.map((s, i) => { const I = icons[s.icon]; return (
      <article key={s.title} className="card service reveal"><I size={34} strokeWidth={1.4} aria-hidden="true" /><span className="num">Service {String(i + 1).padStart(2, '0')}</span><h3>{s.title}</h3><p>{s.desc}</p><Button href="#contact" variant="ghost">Contact me</Button></article>) })}</div>
  </div></section>)
}
