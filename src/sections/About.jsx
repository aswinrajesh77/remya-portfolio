import SectionTitle from '../components/SectionTitle.jsx'
import { data } from '../data/portfolioData.js'
export default function About() {
  const i = data.images.about
  return (<section id="about" className="sec alt"><div className="wrap about">
    <div className="frame reveal"><img loading="lazy" src={i.src} srcSet={i.srcSet} sizes="(max-width:800px) 90vw, 420px" alt="Remya R standing in a softly lit corridor" /></div>
    <div className="reveal"><SectionTitle>A Little About Me</SectionTitle><p className="body">{data.bio}</p></div>
  </div></section>)
}
