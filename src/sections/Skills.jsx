import SectionTitle from '../components/SectionTitle.jsx'
import { data } from '../data/portfolioData.js'
export default function Skills() {
  return (<section id="skills" className="sec alt"><div className="wrap">
    <SectionTitle>My Expertise</SectionTitle>
    <ul className="skills">{data.skills.map((s, i) => <li key={s} className="card reveal"><span className="num">{String(i + 1).padStart(2, '0')}</span><h3>{s}</h3></li>)}</ul>
  </div></section>)
}
