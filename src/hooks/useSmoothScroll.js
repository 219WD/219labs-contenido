// hooks/useSmoothScroll.js
import { useEffect } from 'react'

export const useSmoothScroll = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return

    console.log('🖱️ Configurando smooth scroll...')

    const handleClick = (e) => {
      const target = e.target.closest('a[href^="#"]')
      if (!target) return

      e.preventDefault()
      const id = target.getAttribute('href').slice(1)
      if (!id) return

      const element = document.getElementById(id)
      if (element) {
        const offset = 80
        const elementPosition = element.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.pageYOffset - offset

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        })
      }
    }

    document.addEventListener('click', handleClick)
    return () => {
      console.log('🧹 Limpiando smooth scroll...')
      document.removeEventListener('click', handleClick)
    }
  }, [])
}