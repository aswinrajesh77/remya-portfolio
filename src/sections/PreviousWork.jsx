import SectionTitle from '../components/SectionTitle.jsx'
import { data } from '../data/portfolioData.js'
export default function PreviousWork() {
  if (!data.show.previousWork || !data.projects.length) return null
  return (<section id="work" className="sec alt"><div className="wrap"><SectionTitle>Selected Work</SectionTitle>
    <div className="skills">{data.projects.map((p) => <article key={p.title} className="card"><h3>{p.title}</h3><p>{p.description}</p>{p.link && <a href={p.link} target="_blank" rel="noopener noreferrer">View</a>}</article>)}</div></div></section>)
}
