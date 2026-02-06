import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './FinalCTA.css'

const FinalCTA = () => {
  const ctaRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !ctaRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      })

      tl.fromTo(
        '.final-cta__title',
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.8 }
      )
        .fromTo(
          '.final-cta__text',
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.2 },
          '-=0.4'
        )
        .fromTo(
          '.final-cta__button',
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
          '-=0.3'
        )
        .fromTo(
          '.final-cta__trust-item',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 },
          '-=0.2'
        )
    }, ctaRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="final-cta" id="contacto" ref={ctaRef}>
      <div className="final-cta__background">
        <div className="final-cta__gradient"></div>
        <div className="final-cta__pattern"></div>
      </div>

      <div className="container-narrow">
        <div className="final-cta__content">
          <h2 className="final-cta__title">
            Tu empresa puede crecer
            <span className="final-cta__title-highlight">
              mucho más de lo que imaginás
            </span>
          </h2>

          <div className="final-cta__body">
            <p className="final-cta__text">
              No necesitás entender marketing.
              <br />
              <strong>Necesitás un equipo que lo entienda por vos.</strong>
            </p>
            <p className="final-cta__text">
              Mientras vos mejorás tu servicio, nosotros trabajamos para que
              cada mes lleguen más clientes.
            </p>
          </div>

          <div className="final-cta__action">
            <a href="https://calendly.com" className="final-cta__button" target="_blank" rel="noopener noreferrer">
              <span className="final-cta__button-icon">
                <i className="fas fa-calendar-check"></i>
              </span>
              <span className="final-cta__button-content">
                <span className="final-cta__button-text">
                  Agendá tu consultoría gratuita ahora
                </span>
                <span className="final-cta__button-subtext">
                  Descubrí qué está frenando el crecimiento de tu empresa y
                  cómo solucionarlo
                </span>
              </span>
              <span className="final-cta__button-arrow">
                <i className="fas fa-arrow-right"></i>
              </span>
            </a>
          </div>

          <div className="final-cta__trust">
            <div className="final-cta__trust-item">
              <i className="fas fa-shield-check"></i>
              <span>Sin compromiso</span>
            </div>
            <div className="final-cta__trust-divider"></div>
            <div className="final-cta__trust-item">
              <i className="fas fa-clock"></i>
              <span>Resultados medibles</span>
            </div>
            <div className="final-cta__trust-divider"></div>
            <div className="final-cta__trust-item">
              <i className="fas fa-chart-line"></i>
              <span>Estrategia personalizada</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FinalCTA