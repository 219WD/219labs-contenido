import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './CTASection.css'

const CTASection = () => {
  const ctaRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !ctaRef.current) return

    const ctx = gsap.context(() => {
      // Animación del título
      gsap.fromTo(
        '.cta-section__title',
        {
          opacity: 0,
          y: 60,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Animación del texto
      const texts = ctaRef.current.querySelectorAll('.cta-section__text p')
      gsap.fromTo(
        texts,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Animación del botón
      gsap.fromTo(
        '.cta-section__button',
        {
          opacity: 0,
          scale: 0.95,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, ctaRef)

    return () => ctx.revert()
  }, [])

  // Función para generar el enlace de WhatsApp
  const getWhatsAppLink = () => {
    const message = "Quiero agendar una consultoria gratuita";
    const encodedMessage = encodeURIComponent(message);
    return `https://api.whatsapp.com/send/?phone=5493816671884&text=${encodedMessage}&type=phone_number&app_absent=0`;
  };

  return (
    <section className="cta-section" id="cta-intermedia" ref={ctaRef}>
      <div className="cta-section__background">
        <div className="cta-section__gradient"></div>
        <div className="cta-section__circles">
          <div className="circle circle--1"></div>
          <div className="circle circle--2"></div>
          <div className="circle circle--3"></div>
        </div>
      </div>

      <div className="container-narrow">
        <div className="cta-section__content">
          <h2 className="cta-section__title">
            Si tu empresa es buena,
            <span className="cta-section__title-highlight">
              merece ser vista
            </span>
          </h2>

          <div className="cta-section__text">
            <p>
              Hoy muchas empresas pierden clientes simplemente porque no están
              bien posicionadas en internet.
            </p>
            <p className="cta-section__question">
              La pregunta no es si necesitás marketing.
              <br />
              <strong>La pregunta es si querés seguir perdiendo oportunidades.</strong>
            </p>
          </div>

          <a 
            href={getWhatsAppLink()} 
            className="cta-section__button"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="cta-section__button-icon">
              <i className="fas fa-calendar-check"></i>
            </span>
            <span className="cta-section__button-content">
              <span className="cta-section__button-text">
                Agendá tu consultoría gratuita
              </span>
              <span className="cta-section__button-subtext">
                y descubrí cómo mejorar tu presencia digital
              </span>
            </span>
            <span className="cta-section__button-arrow">
              <i className="fas fa-arrow-right"></i>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default CTASection