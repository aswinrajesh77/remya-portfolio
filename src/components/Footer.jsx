import { Instagram, Linkedin, Youtube } from 'lucide-react'
import { data } from '../data/portfolioData.js'
import { links } from './Navbar.jsx'
export default function Footer() {
  const s = [[data.instagram, 'Instagram', Instagram], [data.linkedin, 'LinkedIn', Linkedin], [data.youtube, 'YouTube', Youtube]].filter((x) => x[0])
  return (<footer className="footer"><div className="wrap foot-in">
    <div><div className="brand">{data.brand}</div><p>{data.title}</p></div>
    <nav aria-label="Footer">{links.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}</nav>
    <div className="social">{s.map(([u, l, I]) => <a key={l} href={u} target="_blank" rel="noopener noreferrer" aria-label={l}><I size={20} /></a>)}</div>
  </div><p className="wrap copy">© {new Date().getFullYear()} {data.name}. All rights reserved.</p></footer>)
}
