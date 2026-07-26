import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import Categories from '../components/Categories.jsx'
import FeaturedCourses from '../components/FeaturedCourses.jsx'
import Stats from '../components/Stats.jsx'
import Testimonials from '../components/Testimonials.jsx'
import CTA from '../components/CTA.jsx'
import Footer from '../components/Footer.jsx'

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <FeaturedCourses />
        <Stats />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  )
}

export default Home
