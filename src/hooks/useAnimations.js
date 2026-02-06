// hooks/useAnimations.js
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Solo registrar en el lado del cliente
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export const useScrollAnimation = (trigger = 'top 80%') => {
  const ref = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !ref.current) return

    const element = ref.current
    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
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
            trigger: element,
            start: trigger,
            end: 'bottom top',
            toggleActions: 'play none none reverse',
            // markers: true, // Descomenta para debug
          },
        }
      )
    }, element)

    return () => ctx.revert()
  }, [trigger])

  return ref
}

export const useStaggerAnimation = (stagger = 0.1, trigger = 'top 80%') => {
  const ref = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !ref.current) return

    const element = ref.current
    const ctx = gsap.context(() => {
      gsap.fromTo(
        element.children,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: stagger,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: trigger,
            end: 'bottom top',
            toggleActions: 'play none none reverse',
            // markers: true, // Descomenta para debug
          },
        }
      )
    }, element)

    return () => ctx.revert()
  }, [stagger, trigger])

  return ref
}

export const useFadeInAnimation = (trigger = 'top 80%') => {
  const ref = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !ref.current) return

    const element = ref.current
    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        {
          opacity: 0,
        },
        {
          opacity: 1,
          duration: 1,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: element,
            start: trigger,
            end: 'bottom top',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, element)

    return () => ctx.revert()
  }, [trigger])

  return ref
}