// components/Benefits.jsx
import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Benefits.css'

const Benefits = () => {
  const benefitsRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !benefitsRef.current) return

    const ctx = gsap.context(() => {
      // Animación del título
      gsap.fromTo(
        '.benefits__title',
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: benefitsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Animación de las cards con stagger
      const cards = benefitsRef.current.querySelectorAll('.benefit-card')
      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 60,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: benefitsRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const benefits = [
    {
      icon: 'fa-users-line',
      title: 'Más clientes sin perseguirlos',
      description:
        'Tu empresa aparece frente a personas que ya están interesadas en comprar.',
    },
    {
      icon: 'fa-shield-halved',
      title: 'Tu marca empieza a verse profesional y confiable',
      description:
        'Cuando alguien te encuentra en redes o Google, siente seguridad y confianza inmediata.',
    },
    {
      icon: 'fa-clock',
      title: 'Dejas de perder tiempo pensando qué publicar',
      description: 'Nosotros creamos',
      features: [
        'Estrategia completa',
        'Ideas de contenido',
        'Guiones para videos',
        'Diseños',
        'Creación de contenidos',
        'Publicidad paga',
        'Optimización constante',
      ],
    },
    {
      icon: 'fa-chart-line',
      title: 'Más ventas con menos improvisación',
      description:
        'Cada publicación, cada anuncio y cada mensaje tiene un objetivo claro: generar clientes.',
    },
    {
      icon: 'fa-database',
      title: 'Decisiones basadas en datos reales',
      description:
        'Analizamos qué funciona y qué no. Mejoramos mes a mes para escalar resultados.',
    },
    {
      icon: 'fa-bullseye',
      title: 'Te enfocás en lo que mejor hacés',
      description:
        'Vos trabajás en tu negocio. Nosotros trabajamos para que crezca.',
    },
  ]

  return (
    <section className="benefits" id="beneficios" ref={containerRef}>
      <div className="container">
        <div className="benefits__header">
          <h2 className="benefits__title">
            Qué cambia cuando tu marketing
            <span className="benefits__title-highlight">
              empieza a funcionar de verdad
            </span>
          </h2>
        </div>

        <div className="benefits__grid" ref={benefitsRef}>
          {benefits.map((benefit, index) => (
            <div className="benefit-card" key={index}>
              <div className="benefit-card__icon">
                <i className={`fas ${benefit.icon}`}></i>
              </div>
              <h3 className="benefit-card__title">{benefit.title}</h3>
              <p className="benefit-card__description">{benefit.description}</p>
              {benefit.features && (
                <ul className="benefit-card__features">
                  {benefit.features.map((feature, idx) => (
                    <li key={idx}>
                      <i className="fas fa-check"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Benefits