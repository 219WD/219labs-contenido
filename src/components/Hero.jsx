// components/Hero.jsx
import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LiquidEther from './LiquidEther.jsx'
import './Hero.css'

gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
  const heroRef = useRef(null)
  const contentRef = useRef(null)
  const ctaRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ 
        defaults: { ease: 'power4.out' },
        delay: 0.5
      })

      // Animación del título principal
      tl.fromTo(
        '.hero__main-title',
        { 
          opacity: 0, 
          y: 60,
          scale: 0.95
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out'
        }
      )
      .fromTo(
        '.hero__headline',
        { 
          opacity: 0, 
          y: 40,
          filter: 'blur(10px)'
        },
        { 
          opacity: 1, 
          y: 0,
          filter: 'blur(0px)',
          duration: 1,
          ease: 'power3.out'
        },
        '-=0.6'
      )
      .fromTo(
        '.hero__column',
        { 
          opacity: 0, 
          y: 50,
          scale: 0.98
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out'
        },
        '-=0.5'
      )
      .fromTo(
        '.hero__simple',
        { 
          opacity: 0, 
          y: 60,
          scale: 0.95
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          duration: 1,
          ease: 'back.out(1.4)'
        },
        '-=0.4'
      )
      .fromTo(
        ctaRef.current,
        { 
          opacity: 0, 
          y: 40,
          scale: 0.9
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'back.out(1.5)'
        },
        '-=0.3'
      )
      .fromTo(
        '.hero__proof-item',
        { 
          opacity: 0, 
          x: -30
        },
        { 
          opacity: 1, 
          x: 0,
          duration: 0.7, 
          stagger: 0.12,
          ease: 'back.out(1.2)'
        },
        '-=0.4'
      )

    }, heroRef)

    return () => {
      ctx.revert()
    }
  }, [])

  // Función para generar el enlace de WhatsApp
  const getWhatsAppLink = () => {
    const message = "Quiero agendar una consultoria gratuita";
    const encodedMessage = encodeURIComponent(message);
    return `https://api.whatsapp.com/send/?phone=5493816671884&text=${encodedMessage}&type=phone_number&app_absent=0`;
  };

  return (
    <section className="hero" ref={heroRef}>
      {/* LiquidEther Background */}
      <div className="hero__liquid-background">
        <LiquidEther
          colors={['#F7931E', '#FF6B35', '#F7931E']}
          mouseForce={20}
          cursorSize={100}
          isViscous
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>

      {/* Overlay gradient para mejorar legibilidad */}
      <div className="hero__overlay"></div>

      <div className="container">
        <div className="hero__content" ref={contentRef}>
          {/* Título principal centrado */}
          <div className="hero__header">
            <h1 className="hero__main-title">
              Tu empresa puede
              <span className="hero__main-title-highlight">vender mucho más...</span>
            </h1>
            <p className="hero__headline">
              Pero hoy probablemente nadie la está viendo.
            </p>
          </div>

          {/* Columnas de texto */}
          <div className="hero__columns">
            <div className="hero__column">
              <div className="hero__column-icon">
                <i className="fas fa-search-dollar"></i>
              </div>
              <p className="hero__column-text">
                Si tu negocio es bueno pero en internet no genera consultas, 
                ventas o clientes nuevos, no es un problema de tu producto…
              </p>
              <p className="hero__column-emphasis">
                es un problema de cómo lo estás mostrando.
              </p>
            </div>

            <div className="hero__column">
              <div className="hero__column-icon">
                <i className="fas fa-bullseye"></i>
              </div>
              <p className="hero__column-text">
                Nosotros nos encargamos de que tu marca aparezca frente a personas 
                que <strong>YA están buscando</strong> lo que vos vendés.
              </p>
            </div>
          </div>

          {/* Caja explicativa */}
          <div className="hero__simple">
            <div className="hero__simple-shine"></div>
            <h3 className="hero__simple-title">Qué hacemos en simple</h3>
            <p className="hero__simple-text">
              Creamos todo el contenido, la estrategia y la publicidad para que
              tu empresa genere consultas, citas y ventas de manera constante.
            </p>
            <div className="hero__simple-divider">
              <span className="hero__simple-line"></span>
              <span className="hero__simple-icon">
                <i className="fas fa-bolt"></i>
              </span>
              <span className="hero__simple-line"></span>
            </div>
            <p className="hero__simple-bottom">
              <strong>Vos te encargás de atender clientes.</strong>
              <br />
              Nosotros de hacer que lleguen.
            </p>
          </div>

          {/* CTA */}
          <div className="hero__cta" ref={ctaRef}>
            <a 
              href={getWhatsAppLink()} 
              className="hero__cta-button"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <span className="hero__cta-glow"></span>
              <span className="hero__cta-icon">
                <i className="fas fa-calendar-check"></i>
              </span>
              <span className="hero__cta-content">
                <span className="hero__cta-text">
                  Agendá una consultoría gratuita
                </span>
                <span className="hero__cta-subtext">
                  y descubrí cuánto podría crecer tu empresa
                </span>
              </span>
              <span className="hero__cta-arrow">
                <i className="fas fa-arrow-right"></i>
              </span>
            </a>
            <p className="hero__cta-disclaimer">
              <i className="fas fa-shield-check"></i>
              Sin compromiso — Te mostramos oportunidades reales de mejora
            </p>
          </div>

          {/* Proof points */}
          <div className="hero__proof">
            <div className="hero__proof-item">
              <span className="hero__proof-icon">
                <i className="fas fa-check-circle"></i>
              </span>
              <span>
                Empresas reales ya están generando clientes nuevos todos los
                meses
              </span>
            </div>
            <div className="hero__proof-item">
              <span className="hero__proof-icon">
                <i className="fas fa-check-circle"></i>
              </span>
              <span>Estrategias basadas en datos reales</span>
            </div>
            <div className="hero__proof-item">
              <span className="hero__proof-icon">
                <i className="fas fa-check-circle"></i>
              </span>
              <span>
                Contenido pensado para vender, no solo para "estar en redes"
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero