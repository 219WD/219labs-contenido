import React, { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './FAQ.css'

const FAQ = () => {
  const faqRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !faqRef.current) return

    const ctx = gsap.context(() => {
      // Animación del header
      gsap.fromTo(
        '.faq__header',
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
            trigger: faqRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Animación de los items
      const items = faqRef.current.querySelectorAll('.faq-item')
      gsap.fromTo(
        items,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: faqRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, faqRef)

    return () => ctx.revert()
  }, [])

  const faqs = [
    {
      question: '¿Tengo que saber marketing?',
      answer: 'No. Nosotros nos encargamos de todo.',
    },
    {
      question: '¿Tengo que grabar contenido?',
      answer:
        'Solo participás cuando sea necesario. Nosotros armamos guiones y planificación.',
    },
    {
      question: '¿Cuánto tardan en verse resultados?',
      answer:
        'Depende del rubro, pero desde el inicio comenzamos a optimizar para generar consultas y ventas.',
    },
    {
      question: '¿Hay contrato obligatorio?',
      answer:
        'No. Trabajamos con empresas que quieren crecer, no con contratos que obligan.',
    },
  ]

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section className="faq" id="preguntas" ref={faqRef}>
      <div className="container-narrow">
        <div className="faq__header">
          <h2 className="faq__title">Preguntas frecuentes</h2>
          <p className="faq__subtitle">
            Resolvemos las dudas más comunes para que tomes la mejor decisión
          </p>
        </div>

        <div className="faq__list">
          {faqs.map((faq, index) => (
            <div
              className={`faq-item ${activeIndex === index ? 'faq-item--active' : ''}`}
              key={index}
            >
              <button
                className="faq-item__question"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                <i
                  className={`fas ${activeIndex === index ? 'fa-minus' : 'fa-plus'}`}
                ></i>
              </button>
              <div className="faq-item__answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ