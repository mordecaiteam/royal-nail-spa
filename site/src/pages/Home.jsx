import Hero from '../components/home/Hero'
import About from '../components/home/About'
import ServicesPreview from '../components/home/ServicesPreview'
import Reviews from '../components/home/Reviews'
import Gallery from '../components/home/Gallery'
import VisitUs from '../components/home/VisitUs'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ServicesPreview />
      <Reviews />
      <Gallery />
      <VisitUs />
    </>
  )
}
