import SectionTitle from '../components/SectionTitle.jsx'
import { data } from '../data/portfolioData.js'
export default function Experience() {
  return (<section id="experience" className="sec"><div className="wrap">
    <SectionTitle>Professional Experience</SectionTitle>
    <article className="job reveal"><span className="badge">Current</span><h3>{data.position}</h3><p className="co">{data.company}</p><p className="yrs">{data.experience}</p></article>
  </div></section>)
}
