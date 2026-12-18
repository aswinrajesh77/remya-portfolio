import SectionTitle from '../components/SectionTitle.jsx'
import { data } from '../data/portfolioData.js'
export default function Testimonials() {
  if (!data.show.testimonials || !data.testimonials.length) return null
  return (<section id="testimonials" className="sec"><div className="wrap"><SectionTitle>Kind Words</SectionTitle>
    <div className="skills">{data.testimonials.map((t) => <blockquote key={t.name} className="card"><p>“{t.quote}”</p><footer>{t.name}{t.role && `, ${t.role}`}</footer></blockquote>)}</div></div></section>)
}
