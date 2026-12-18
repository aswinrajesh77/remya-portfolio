import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { data } from '../data/portfolioData.js'
import Button from './Button.jsx'
export const links = [['home','Home'],['about','About'],['experience','Experience'],['skills','Skills'],['portfolio','Portfolio'],['services','Services'],['contact','Contact']]
export default function Navbar() {
  const [open, setOpen] = useState(false), [active, setActive] = useState('home'), [solid, setSolid] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    links.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])
  return (
    <header className={`nav ${solid || open ? 'solid' : ''}`}>
      <div className="wrap nav-in">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>{data.brand}</a>
        <nav className={`menu ${open ? 'open' : ''}`} aria-label="Main">
          {links.map(([id, t]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{t}</a>)}
          <Button href="#contact" onClick={() => setOpen(false)}>Let's Connect</Button>
        </nav>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>)
}
