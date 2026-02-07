import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__brand">
            <div className="footer__logo-container">
              <img 
                src="/logo-blanco.png" 
                alt="Crecimiento Digital Logo" 
                className="footer__logo-image"
              />
              <h3 className="footer__logo">Crecimiento Digital</h3>
            </div>
            <p className="footer__tagline">
              Hacemos que tu empresa aparezca frente a personas que ya están
              buscando lo que vendés.
            </p>
          </div>

          <div className="footer__social">
            <a 
              href="https://www.facebook.com/219labs" 
              className="footer__social-link" 
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-facebook"></i>
            </a>
            <a 
              href="https://www.instagram.com/219labs" 
              className="footer__social-link" 
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a 
              href="https://www.linkedin.com/company/219labs" 
              className="footer__social-link" 
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-linkedin"></i>
            </a>
            <a 
              href="https://wa.me/5493816671884" 
              className="footer__social-link" 
              aria-label="WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-whatsapp"></i>
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2026 Crecimiento Digital. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer