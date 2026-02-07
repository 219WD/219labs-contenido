import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LiquidEther from "./LiquidEther";
import "./FinalCTA.css";

gsap.registerPlugin(ScrollTrigger);

const FinalCTA = () => {
  const ctaRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || !ctaRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        ".final-cta__title",
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.8 },
      )
        .fromTo(
          ".final-cta__column",
          { opacity: 0, y: 50, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 1, stagger: 0.15 },
          "-=0.4",
        )
        .fromTo(
          ".final-cta__button",
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" },
          "-=0.3",
        )
        .fromTo(
          ".final-cta__trust-item",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 },
          "-=0.2",
        );
    }, ctaRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="final-cta" id="contacto" ref={ctaRef}>
      {/* LiquidEther Background */}
      <div className="final-cta__liquid-background">
        <LiquidEther
          colors={["#F7931E", "#FF6B35", "#F7931E"]}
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
      <div className="final-cta__overlay"></div>

      <div className="container">
        <div className="final-cta__content">
          <h2 className="final-cta__title">
            Tu empresa puede crecer
            <span className="final-cta__title-highlight">
              mucho más de lo que imaginás
            </span>
          </h2>

          {/* Columnas de texto */}
          <div className="final-cta__columns">
            <div className="final-cta__column">
              <div className="final-cta__column-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <p className="final-cta__column-text">
                No necesitás entender marketing.
              </p>
              <p className="final-cta__column-emphasis">
                Necesitás un equipo que lo entienda por vos.
              </p>
            </div>

            <div className="final-cta__column">
              <div className="final-cta__column-icon">
                <i className="fas fa-rocket"></i>
              </div>
              <p className="final-cta__column-text">
                Mientras vos mejorás tu servicio, nosotros trabajamos para que
                cada mes lleguen más clientes.
              </p>
            </div>
          </div>

          <div className="final-cta__action">
            <a
              href="https://api.whatsapp.com/send/?phone=5493816671884&text=Quiero+agendar+una+consultoria+gratuita&type=phone_number&app_absent=0"
              className="final-cta__button"
              target="_blank"
              rel="noopener noreferrer"
            >
              {" "}
              <span className="final-cta__button-icon">
                <i className="fas fa-calendar-check"></i>
              </span>
              <span className="final-cta__button-content">
                <span className="final-cta__button-text">
                  Agendá tu consultoría gratuita ahora
                </span>
                <span className="final-cta__button-subtext">
                  Descubrí qué está frenando el crecimiento de tu empresa y cómo
                  solucionarlo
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
  );
};

export default FinalCTA;
