import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Pricing.css'

const Pricing = () => {
  const pricingRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !pricingRef.current) return

    const ctx = gsap.context(() => {
      // Animación del header
      gsap.fromTo(
        '.pricing__header',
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
            trigger: pricingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Animación de las cards
      const cards = pricingRef.current.querySelectorAll('.pricing-card')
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
            trigger: pricingRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Animación de la nota
      gsap.fromTo(
        '.pricing__note',
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: pricingRef.current,
            start: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, pricingRef)

    return () => ctx.revert()
  }, [])

  const plans = [
    {
      name: 'INICIO',
      tagline: 'Ideal para empresas que quieren empezar a generar presencia digital profesional.',
      features: [
        'Estrategia base de contenido',
        'Creación de piezas gráficas estratégicas',
        'Guiones para contenido en video',
        'Publicidad paga básica',
        'Reporte mensual de resultados',
      ],
      cta: 'Empezar ahora',
      highlight: false,
      whatsappMessage: 'Hola estoy interesado en el plan INICIO'
    },
    {
      name: 'CRECIMIENTO',
      tagline: 'El equilibrio perfecto entre posicionamiento, contenido y generación de clientes nuevos.',
      badge: 'RECOMENDADO',
      features: [
        'Todo lo del plan Inicio',
        'Mayor volumen de contenido estratégico',
        'Campañas publicitarias avanzadas',
        'Optimización constante basada en datos',
        'Análisis profundo del comportamiento del cliente',
        'Ajustes estratégicos mensuales',
      ],
      tag: 'El plan más elegido por empresas que quieren crecer en serio',
      cta: 'Elegir Crecimiento',
      highlight: true,
      whatsappMessage: 'Hola estoy interesado en el plan CRECIMIENTO'
    },
    {
      name: 'EXPANSIÓN',
      tagline: 'Pensado para empresas que buscan escalar fuerte su presencia y volumen de clientes.',
      features: [
        'Todo lo del plan Crecimiento',
        'Estrategia multi-plataforma completa',
        'Producción avanzada de contenido',
        'Campañas publicitarias de alto alcance',
        'Optimización semanal',
        'Soporte estratégico prioritario',
      ],
      cta: 'Escalar ahora',
      highlight: false,
      whatsappMessage: 'Hola estoy interesado en el plan EXPANSIÓN'
    },
  ]

  // Función para generar el enlace de WhatsApp
  const getWhatsAppLink = (message) => {
    const encodedMessage = encodeURIComponent(message);
    return `https://api.whatsapp.com/send/?phone=5493816671884&text=${encodedMessage}&type=phone_number&app_absent=0`;
  };

  return (
    <section className="pricing" id="precios" ref={pricingRef}>
      <div className="container">
        <div className="pricing__header">
          <h2 className="pricing__title">
            Elegí el nivel de crecimiento
            <span className="pricing__title-highlight">
              que querés para tu empresa
            </span>
          </h2>
          <p className="pricing__subtitle">
            Todos incluyen consultoría estratégica inicial
          </p>
        </div>

        <div className="pricing__grid">
          {plans.map((plan, index) => (
            <div
              className={`pricing-card ${plan.highlight ? 'pricing-card--highlight' : ''}`}
              key={index}
            >
              {plan.badge && (
                <div className="pricing-card__badge">
                  <i className="fas fa-star"></i>
                  {plan.badge}
                </div>
              )}

              <div className="pricing-card__header">
                <h3 className="pricing-card__name">{plan.name}</h3>
                <p className="pricing-card__tagline">{plan.tagline}</p>
              </div>

              <ul className="pricing-card__features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <i className="fas fa-circle-check"></i>
                    {feature}
                  </li>
                ))}
              </ul>

              {plan.tag && (
                <div className="pricing-card__tag">
                  <i className="fas fa-trophy"></i>
                  {plan.tag}
                </div>
              )}

              <a 
                href={getWhatsAppLink(plan.whatsappMessage)}
                className="pricing-card__cta"
                target="_blank"
                rel="noopener noreferrer"
              >
                {plan.cta}
                <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          ))}
        </div>

        <div className="pricing__note">
          <i className="fas fa-info-circle"></i>
          <p>
            Todos los planes están diseñados para adaptarse a las necesidades específicas
            de tu empresa. Contáctanos para conocer detalles y precios.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Pricing