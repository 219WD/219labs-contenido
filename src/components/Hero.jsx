// components/Hero.jsx
import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Hero.css'

gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const ctx = gsap.context(() => {
      // Entrada principal con stagger mejorado
      const tl = gsap.timeline({ 
        defaults: { ease: 'power4.out' },
        delay: 0.3
      })

      // Animación de título con efecto wave
      tl.fromTo(
        titleRef.current.querySelectorAll('.hero__title-line'),
        { 
          opacity: 0, 
          y: 100,
          rotateX: -90,
          transformOrigin: 'top center'
        },
        { 
          opacity: 1, 
          y: 0,
          rotateX: 0,
          duration: 1.2, 
          stagger: 0.15,
          ease: 'back.out(1.7)'
        }
      )
      .fromTo(
        '.hero__subtitle-hook',
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8 },
        '-=0.6'
      )
      .fromTo(
        '.hero__subtitle-text',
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
          stagger: 0.2,
          ease: 'power3.out'
        },
        '-=0.4'
      )
      .fromTo(
        '.hero__simple',
        { 
          opacity: 0, 
          y: 60,
          scale: 0.9,
          rotateX: -15
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          rotateX: 0,
          duration: 1,
          ease: 'back.out(1.4)'
        },
        '-=0.5'
      )
      .fromTo(
        ctaRef.current,
        { 
          opacity: 0, 
          y: 40,
          scale: 0.8
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'back.out(1.5)'
        },
        '-=0.4'
      )
      .fromTo(
        '.hero__proof-item',
        { 
          opacity: 0, 
          x: -40,
          rotateY: -45
        },
        { 
          opacity: 1, 
          x: 0,
          rotateY: 0,
          duration: 0.7, 
          stagger: 0.12,
          ease: 'back.out(1.2)'
        },
        '-=0.5'
      )

      // Animación de partículas
      gsap.to('.hero__particle', {
        y: 'random(-100, 100)',
        x: 'random(-100, 100)',
        duration: 'random(3, 5)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: {
          amount: 2,
          from: 'random'
        }
      })

      // Parallax suave en scroll
      gsap.to('.hero__gradient', {
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        },
        y: 200,
        opacity: 0.5
      })

    }, heroRef)

    // Mouse movement parallax
    const handleMouseMove = (e) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      }

      gsap.to('.hero__title-line--highlight', {
        x: mouseRef.current.x * 0.5,
        y: mouseRef.current.y * 0.5,
        duration: 0.5,
        ease: 'power2.out'
      })

      gsap.to('.hero__simple', {
        rotateY: mouseRef.current.x * 0.3,
        rotateX: -mouseRef.current.y * 0.3,
        duration: 0.5,
        ease: 'power2.out'
      })
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      ctx.revert()
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <section className="hero" ref={heroRef}>
      {/* Background mejorado */}
      <div className="hero__background">
        <div className="hero__gradient"></div>
        <div className="hero__gradient-orb hero__gradient-orb--1"></div>
        <div className="hero__gradient-orb hero__gradient-orb--2"></div>
        <div className="hero__gradient-orb hero__gradient-orb--3"></div>
        <div className="hero__pattern"></div>
        <div className="hero__noise"></div>
        
        {/* Partículas flotantes */}
        {[...Array(15)].map((_, i) => (
          <div 
            key={i} 
            className="hero__particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`
            }}
          ></div>
        ))}
      </div>

      <div className="container">
        <div className="hero__content">
          {/* Títulos */}
          <div className="hero__titles" ref={titleRef}>
            <h1 className="hero__title">
              <span className="hero__title-line">Tu empresa puede</span>
              <span className="hero__title-line hero__title-line--highlight">
                vender mucho más...
                <span className="hero__title-glow"></span>
              </span>
            </h1>
            <p className="hero__subtitle-hook">
              Pero hoy probablemente nadie la está viendo.
            </p>
          </div>

          {/* Subtítulos */}
          <div className="hero__subtitle" ref={subtitleRef}>
            <p className="hero__subtitle-text">
              <span>
                Si tu negocio es bueno pero en internet no genera consultas,
                ventas o clientes nuevos, no es un problema de tu producto…
              </span>
              <span className="hero__subtitle-emphasis">
                es un problema de cómo lo estás mostrando.
              </span>
            </p>
            <p className="hero__subtitle-text">
              Nosotros nos encargamos de que tu marca aparezca frente a personas
              que <strong>YA están buscando</strong> lo que vos vendés.
            </p>
          </div>

          {/* Caja explicativa con 3D */}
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

          {/* CTA mejorado */}
          <div className="hero__cta" ref={ctaRef}>
            <a 
              href="#contacto" 
              className="hero__cta-button"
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