import React, { useState } from 'react';
import './App.css'; // Asegúrate de importar tu archivo CSS

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // --- CONFIGURACIÓN WHATSAPP ---
  // 1. Coloca aquí el número (código país + número) sin espacios ni símbolos (+).
  // Ejemplo Colombia: 57 + número
  const phoneNumber = "573203128685"; 
  
  // 2. El mensaje predeterminado que aparecerá escrito
  const message = "Hola VivasGómez consultorio, quisiera agendar una cita.";
  
  // 3. Generamos el link automático
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  // ... resto del código (return) ...
  

  return (
    <div className="landing-container">
      {/* --- Header / Navbar --- */}
      <nav className="navbar">
        <div className="logo">
          <h1>VivasGómez<span className="text-light">Odontología</span></h1>
        </div>
        
        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <a href="#inicio" onClick={toggleMenu}>Inicio</a>
          <a href="#servicios" onClick={toggleMenu}>Tratamientos</a>
          <a href="#nosotros" onClick={toggleMenu}>Nosotros</a>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-nav">Agendar Cita</a>
        </div>

        <div className="menu-toggle" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <header id="inicio" className="hero-section">
        <div className="hero-content">
          <h2>Tu mejor sonrisa comienza aquí</h2>
          <p>Odontología estética y funcional con los más altos estándares de calidad y tecnología.</p>
          <div className="hero-buttons">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary">Reservar Cita</a>
            <a href="#servicios" className="btn-secondary">Ver Servicios</a>
          </div>
        </div>
        <div className="hero-overlay"></div>
      </header>

      {/* --- Servicios --- */}
      <section id="servicios" className="services-section">
        <div className="section-header">
          <h3>Nuestros Servicios</h3>
          <p>Cuidamos cada detalle de tu salud bucal</p>
        </div>
        
        <div className="cards-grid">
          <div className="card">
            <div className="icon-box">🦷</div>
            <h4>Diseño de Sonrisa</h4>
            <p>Transformamos tu sonrisa con carillas y blanqueamiento de última generación.</p>
          </div>
          <div className="card">
            <div className="icon-box">🔧</div>
            <h4>Ortodoncia</h4>
            <p>Brackets estéticos, metálicos y alineadores invisibles para alinear tus dientes.</p>
          </div>
          <div className="card">
            <div className="icon-box">🛡️</div>
            <h4>Implantes Dentales</h4>
            <p>Recupera la funcionalidad y estética con soluciones fijas y duraderas.</p>
          </div>
          <div className="card">
            <div className="icon-box">✨</div>
            <h4>Limpieza Profunda</h4>
            <p>Profilaxis y destartraje para mantener tus encías y dientes sanos.</p>
          </div>
        </div>
      </section>

      {/* --- Sobre Nosotros --- */}
      <section id="nosotros" className="about-section">
        <div className="about-content">
          <h3>Expertos en Confianza</h3>
          <p>
            En <strong>Vivas Gómez Odontología</strong>, combinamos experiencia clínica con un trato humano y cercano. 
            Entendemos que visitar al dentista es un acto de confianza, por eso nuestro consultorio está diseñado 
            para brindarte tranquilidad y confort.
          </p>
          <ul className="features-list">
            <li>✓ Profesionales Certificados</li>
            <li>✓ Tecnología de Vanguardia</li>
            <li>✓ Atención Personalizada</li>
          </ul>
        </div>
      </section>
     {/* --- Sección de Ubicación / Mapa --- */}
      <section className="map-section">
        <div className="map-container">
          <div className="map-info">
            <h3>Nuestra Ubicación</h3>
            <p>Visítanos para tu valoración gratuita.</p>
            <p><strong>Dirección:</strong> Calle 123 # 45-67, Barrio El Centro</p>
          </div>
          
          <div className="google-map">
            {/* Este es un iframe de ejemplo. Abajo te explico cómo sacar el tuyo propio */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d204.26533621633538!2d-72.51666765672884!3d7.813571579796616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e66476e479c5095%3A0x91799b0efa4d462e!2sDroguer%C3%ADa%20Farma%20GLU!5e1!3m2!1ses-419!2sco!4v1770066049160!5m2!1ses-419!2sco"
              width="100%" 
              height="450" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Vivas Gómez Odontología"
            ></iframe>
          </div>
        </div>
      </section>
      {/* --- Botón Flotante de WhatsApp --- */}
      <a 
        href="https://wa.me/573118677442?text=Hola,%20quisiera%20agendar%20una%20cita%20en%20Vivas%20Gómez%20Odontología" 

        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img 
          src="http://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
          alt="WhatsApp" 
        />
      </a>

      {/* --- Footer / Contacto --- */}
      <footer id="contacto" className="footer-section">
        <div className="footer-content">
          <div className="footer-col">
            <h4>Vivas Gómez</h4>
            <p>Odontología Integral</p>
          </div>
          <div className="footer-col">
            <h4>Contacto</h4>
            <p>📞 +57 311 867 7442</p>
            <p>📍 Calle 123 # 45-67, Ciudad</p>
            <p>✉️ contacto@vivasgomez.com</p>
          </div>
          <div className="footer-col">
            <h4>Horarios</h4>
            <p>Lunes - Viernes: 8:00 AM - 6:00 PM</p>
            <p>Sábados: 9:00 AM - 1:00 PM</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Vivas Gómez Odontología. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;