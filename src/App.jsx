import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Experience from './sections/Experience.jsx'
import Skills from './sections/Skills.jsx'
import VideoGallery from './sections/VideoGallery.jsx'
import PreviousWork from './sections/PreviousWork.jsx'
import Testimonials from './sections/Testimonials.jsx'
import Services from './sections/Services.jsx'
import Contact from './sections/Contact.jsx'

export default function App() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (<>
    <Navbar /><main>
      <Hero /><About /><Experience /><Skills /><VideoGallery /><PreviousWork /><Testimonials /><Services /><Contact />
    </main><Footer />
  </>)
}
