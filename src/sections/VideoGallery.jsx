import { useState } from 'react'
import { Play, ExternalLink } from 'lucide-react'
import SectionTitle from '../components/SectionTitle.jsx'
import { data } from '../data/portfolioData.js'
const embedUrl = (u) => { const x = new URL(u); return `${x.origin}${x.pathname.replace(/\/?$/, '/')}embed/` }
function Reel({ url, label }) {
  const [on, setOn] = useState(false)
  return (<div className="reel reveal">
    <div className="reel-box">
      {on ? <iframe src={embedUrl(url)} title={`${label} on Instagram`} loading="lazy" allowFullScreen scrolling="no" />
        : <button className="poster" onClick={() => setOn(true)} aria-label={`Load ${label}`}><span className="play"><Play size={26} /></span><span>{label}</span></button>}
    </div>
    <a className="watch" href={url} target="_blank" rel="noopener noreferrer">Watch on Instagram <ExternalLink size={15} /></a>
  </div>)
}
export default function VideoGallery() {
  return (<section id="portfolio" className="sec"><div className="wrap">
    <SectionTitle>My Creative Work</SectionTitle>
    <div className="reels">{data.reels.map((r) => <Reel key={r.url} {...r} />)}</div>
  </div></section>)
}
