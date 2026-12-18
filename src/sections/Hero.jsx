import { data } from '../data/portfolioData.js'
import Button from '../components/Button.jsx'
export default function Hero() {
  const i = data.images.hero
  return (<section id="home" className="hero"><div className="wrap hero-in">
    <div className="hero-text">
      <p className="kicker">{data.title}</p>
      <h1>{data.brand}</h1>
      <p className="lead">{data.intro}</p><p className="sub">{data.subIntro}</p>
      <div className="btns"><Button href="#portfolio">View my work</Button><Button href="#contact" variant="ghost">Let's connect</Button></div>
    </div>
    <div className="frame"><img src={i.src} srcSet={i.srcSet} sizes="(max-width:800px) 90vw, 460px" alt="Portrait of Remya R in a white shirt" fetchpriority="high" /></div>
  </div></section>)
}
