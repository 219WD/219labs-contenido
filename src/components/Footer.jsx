import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__brand">
            <h3 className="footer__logo">Crecimiento Digital</h3>
            <p className="footer__tagline">
              Hacemos que tu empresa aparezca frente a personas que ya están
              buscando lo que vendés.
            </p>
          </div>

          <div className="footer__social">
            <a href="#" className="footer__social-link">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="#" className="footer__social-link">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" className="footer__social-link">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="#" className="footer__social-link">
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
