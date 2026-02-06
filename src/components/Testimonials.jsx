import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Testimonials.css'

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
      quote:
        'Antes publicábamos sin estrategia y no pasaba nada. Hoy tenemos consultas todos los días.',
      author: 'María González',
      company: 'Estudio Jurídico MG',
      rating: 5,
    },
    {
      quote:
        'No sabíamos lo importante que era la publicidad digital hasta que empezamos a ver resultados reales.',
      author: 'Carlos Ramírez',
      company: 'Clínica Dental CR',
      rating: 5,
    },
    {
      quote:
        'El equipo se encargó de todo. Nosotros solo tuvimos que enfocarnos en vender.',
      author: 'Laura Martínez',
      company: 'Inmobiliaria Premium',
      rating: 5,
    },
  ]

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
            <div className="testimonial-card" key={index}>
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
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">
                  <i className="fas fa-user"></i>
                </div>
                <div className="testimonial-card__info">
                  <p className="testimonial-card__name">{testimonial.author}</p>
                  <p className="testimonial-card__company">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials