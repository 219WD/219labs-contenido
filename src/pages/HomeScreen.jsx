// HomeScreen.jsx
import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import Hero from '../components/Hero'
import Benefits from '../components/Benefits'
import Process from '../components/Process'
import Testimonials from '../components/Testimonials'
import CTASection from '../components/CTASection'
import Pricing from '../components/Pricing'
import FAQ from '../components/FAQ'
import FinalCTA from '../components/FinalCTA'
import Footer from '../components/Footer'

const HomeScreen = () => {
  useSmoothScroll()

  useEffect(() => {
    if (typeof window === 'undefined') return

    // Registrar plugins de GSAP
    gsap.registerPlugin(ScrollTrigger)
    
    // Configurar ScrollTrigger globalmente
    ScrollTrigger.config({
      autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
      limitCallbacks: true,
      ignoreMobileResize: true
    })

    // Refrescar ScrollTrigger después de que todo se cargue
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 1000)

    return () => {
      clearTimeout(timer)
      // Limpiar todas las instancias de ScrollTrigger
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <main className="home-screen">
      <Hero />
      <Benefits />
      <Process />
      <Testimonials />
      <CTASection />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  )
}

export default HomeScreen