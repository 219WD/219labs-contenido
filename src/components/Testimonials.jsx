import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Testimonials.css'

// Importar las imágenes
import ColorUva from '../assets/coloruva.jpg'
import Albiero from '../assets/albiero.jpg'
import Canepa from '../assets/aclogo.png'

const Testimonials = () => {
  const testimonialsRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !testimonialsRef.current) return

    const ctx = gsap.context(() => {
      // Animación del header
      gsap.fromTo(
        '.testimonials__header',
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
            trigger: testimonialsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Animación de las cards
      const cards = testimonialsRef.current.querySelectorAll('.testimonial-card')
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
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: testimonialsRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, testimonialsRef)

    return () => ctx.revert()
  }, [])

  const testimonials = [
    {
      id: 1,
      name: 'Maria Emilia',
      role: 'CEO, ColorUva',
      quote: 'Empezamos de cero sin ventas en la web y ahora facturamos de forma estable. Ordenaron nuestro contenido y nos guiaron paso a paso en la creación de contenido. Son muy atentos de todo lo que pasa en mi local.',
      metrics: [
        { value: '68%', label: 'Tasa Conv.' },
        { value: '5.8x', label: 'ROAS' }
      ],
      logo: ColorUva,
      logoAlt: 'ColorUva',
      placeholder: 'ME',
      url: 'https://coloruva.com.ar/',
      urlLabel: 'Visitar sitio web',
      featured: false,
      rating: 5,
      clientType: 'coloruva'
    },
    {
      id: 2,
      name: 'Alejandro Zambrizzi',
      role: 'Director, Albiero Seguridad',
      quote: 'Nuestra presencia online se transformó completamente con Meta Ads y Google Ads. Pasamos de recibir apenas 10 consultas a más de 300 mensajes mensuales. El crecimiento ha sido exponencial y constante cada mes.',
      metrics: [
        { value: '+2900%', label: 'Leads' },
        { value: '10 → 300', label: 'Mensajes/Mes' }
      ],
      logo: Albiero,
      logoAlt: 'Albiero Seguridad',
      placeholder: 'AZ',
      url: 'https://www.instagram.com/albieroseguridad.tuc/',
      urlLabel: 'Ver Instagram',
      featured: true,
      rating: 5,
      clientType: 'albiero'
    },
    {
      id: 3,
      name: 'Alejandro Canepa',
      role: 'Dueño, Canepa Peluquería',
      quote: 'Creamos contenido desde cero logrando una presencia online sólida. Los resultados son claros: pasamos de cero a generar entre 250 y 350 mensajes de clientas de calidad. La estrategia fue impecable.',
      metrics: [
        { value: '250-350', label: 'Mensajes de Clientas' },
        { value: 'Desde 0', label: 'Inicio' }
      ],
      logo: Canepa,
      logoAlt: 'Canepa Peluquería',
      placeholder: 'AC',
      url: 'https://www.facebook.com/alejandrocanepapeluqueria1',
      urlLabel: 'Visitar Facebook',
      featured: false,
      rating: 5,
      clientType: 'canepa'
    }
  ]

  // Función para generar el enlace de WhatsApp
  const getWhatsAppLink = () => {
    const message = "Quiero agendar una consultoria gratuita";
    const encodedMessage = encodeURIComponent(message);
    return `https://api.whatsapp.com/send/?phone=5493816671884&text=${encodedMessage}&type=phone_number&app_absent=0`;
  };

  return (
    <section className="testimonials" id="testimonios" ref={testimonialsRef}>
      <div className="container">
        <div className="testimonials__header">
          <h2 className="testimonials__title">
            Empresas que ya están creciendo
            <span className="testimonials__title-highlight">
              con nuestro sistema
            </span>
          </h2>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((testimonial, index) => (
            <div 
              className={`testimonial-card ${testimonial.featured ? 'testimonial-card--featured' : ''}`} 
              key={testimonial.id}
              data-client={testimonial.clientType}
            >
              {testimonial.featured && (
                <div className="testimonial-card__badge">
                  <i className="fas fa-star"></i>
                  Destacado
                </div>
              )}
              
              <div className="testimonial-card__quote-icon">
                <i className="fas fa-quote-left"></i>
              </div>
              
              <div className="testimonial-card__rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <i key={i} className="fas fa-star"></i>
                ))}
              </div>
              
              <blockquote className="testimonial-card__quote">
                "{testimonial.quote}"
              </blockquote>
              
              {/* Métricas */}
              <div className="testimonial-card__metrics">
                {testimonial.metrics.map((metric, idx) => (
                  <div key={idx} className="testimonial-card__metric">
                    <span className="testimonial-card__metric-value">{metric.value}</span>
                    <span className="testimonial-card__metric-label">{metric.label}</span>
                  </div>
                ))}
              </div>
              
              <div className="testimonial-card__author">
                <div className={`testimonial-card__avatar ${
                  testimonial.clientType === 'canepa' ? 'testimonial-card__avatar--canepa' : ''
                }`}>
                  <img 
                    src={testimonial.logo}
                    alt={testimonial.logoAlt}
                    className="testimonial-card__avatar-logo"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = `<div class="testimonial-card__avatar-placeholder">${testimonial.placeholder}</div>`;
                    }}
                    style={{
                      // Estilo específico para el logo de Canepa
                      ...(testimonial.clientType === 'canepa' && {
                        padding: '8px',
                        backgroundColor: 'white'
                      })
                    }}
                  />
                </div>
                <div className="testimonial-card__info">
                  <p className="testimonial-card__name">{testimonial.name}</p>
                  <p className="testimonial-card__company">{testimonial.role}</p>
                </div>
              </div>
              
              {/* Enlace al sitio del cliente */}
              <a 
                href={testimonial.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="testimonial-card__link"
              >
                {testimonial.urlLabel}
                <i className="fas fa-external-link-alt"></i>
              </a>
            </div>
          ))}
        </div>

        {/* CTA al final */}
        <div className="testimonials__cta">
          <p className="testimonials__cta-text">¿Listo para resultados como estos?</p>
          <a 
            href={getWhatsAppLink()} 
            className="testimonial__cta-button"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="testimonial__cta-button-icon">
              <i className="fab fa-whatsapp"></i>
            </span>
            Sí, quiero estos resultados
          </a>
        </div>
      </div>
    </section>
  )
}

export default Testimonials