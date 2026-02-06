import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Process.css'

const Process = () => {
  const processRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !processRef.current) return

    const ctx = gsap.context(() => {
      // Animación del header
      gsap.fromTo(
        '.process__header',
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: processRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Animación del intro
      gsap.fromTo(
        '.process__intro',
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: processRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Animación de los pasos con stagger
      const steps = processRef.current.querySelectorAll('.process-step')
      gsap.fromTo(
        steps,
        {
          opacity: 0,
          x: -30,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: processRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Animación del resultado final
      gsap.fromTo(
        '.process__result',
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: processRef.current,
            start: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, processRef)

    return () => ctx.revert()
  }, [])

  const steps = [
    {
      number: '01',
      title: 'Consultoría gratuita',
      description: 'Nos reunimos con vos para entender:',
      points: [
        'Qué vende tu empresa',
        'Qué te diferencia de tu competencia',
        'Cuáles son tus productos o servicios más fuertes',
        'Cómo estás comunicando hoy tu marca',
      ],
      icon: 'fa-comments',
    },
    {
      number: '02',
      title: 'Auditoría profunda',
      description:
        'Analizamos todo tu ecosistema digital. Detectamos problemas que muchas empresas ni saben que tienen, por ejemplo:',
      points: [
        'Redes sociales que no generan ventas',
        'Falta de presencia en Google',
        'Comunicación poco clara',
        'Contenido que no convierte',
        'Oportunidades desaprovechadas',
      ],
      icon: 'fa-magnifying-glass-chart',
    },
    {
      number: '03',
      title: 'Estrategia personalizada',
      description:
        'Creamos un plan completo para que tu marca atraiga clientes reales.',
      subtitle: 'Incluye:',
      points: [
        'Estrategia de contenido orgánico',
        'Estrategia de publicidad paga en redes y Google',
        'Guiones para videos de alta conversión',
        'Diseños enfocados en beneficios del cliente',
        'Optimización de perfiles y presencia digital',
      ],
      icon: 'fa-lightbulb',
    },
    {
      number: '04',
      title: 'Atracción de clientes nuevos',
      description:
        'Mostramos tu empresa a personas interesadas en comprar lo que ofrecés.',
      points: [
        'Usamos publicidad inteligente para llegar a clientes potenciales en el momento correcto.',
      ],
      icon: 'fa-rocket',
    },
    {
      number: '05',
      title: 'Optimización y crecimiento constante',
      description: 'Analizamos cómo se comportan los usuarios:',
      points: [
        'Qué contenido funciona mejor',
        'Qué anuncios generan más consultas',
        'Qué mensajes convierten más',
      ],
      footer: 'Y mejoramos todo mes a mes para escalar resultados.',
      icon: 'fa-chart-simple',
    },
  ]

  return (
    <section className="process" id="proceso" ref={processRef}>
      <div className="container-narrow">
        <div className="process__header">
          <h2 className="process__title">
            Cómo hacemos que tu empresa
            <span className="process__title-highlight">
              empiece a generar clientes nuevos
            </span>
          </h2>
        </div>

        <div className="process__intro">
          <p className="process__intro-text">
            No trabajamos con suposiciones.
            <br />
            <strong>Trabajamos con un método probado.</strong>
          </p>
        </div>

        <div className="process__timeline">
          {steps.map((step, index) => (
            <div className="process-step" key={index}>
              <div className="process-step__number">
                <span>{step.number}</span>
              </div>
              <div className="process-step__content">
                <div className="process-step__icon">
                  <i className={`fas ${step.icon}`}></i>
                </div>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__description">{step.description}</p>
                {step.subtitle && (
                  <p className="process-step__subtitle">{step.subtitle}</p>
                )}
                {step.points && (
                  <ul className="process-step__points">
                    {step.points.map((point, idx) => (
                      <li key={idx}>
                        <i className="fas fa-circle-check"></i>
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
                {step.footer && (
                  <p className="process-step__footer">{step.footer}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="process__result">
          <div className="process__result-content">
            <i className="fas fa-trophy"></i>
            <h3>Resultado final</h3>
            <p>
              Un sistema que trabaja todos los días para atraer clientes nuevos
              a tu empresa.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Process