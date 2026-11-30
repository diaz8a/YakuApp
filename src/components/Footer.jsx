import { Droplets, Heart, ExternalLink, Shield, Sparkles } from 'lucide-react';

function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-main-grid">
          {/* Brand Info */}
          <div className="footer-brand-col">
            <div className="footer-brand">
              <div className="brand-icon-wrapper">
                <Droplets className="brand-icon" size={24} />
              </div>
              <div>
                <span className="brand-title">YakuApp</span>
                <span className="footer-tagline"> • AquaTech Amazonia</span>
              </div>
            </div>
            <p className="footer-description">
              Plataforma ciudadana y tecnológica para el monitoreo, sensibilización y defensa del río Nanay, fuente vital de agua potable para medio millón de peruanos en Loreto.
            </p>
            <div className="footer-social-links">
              <a 
                href="https://github.com/diaz8a/YakuApp" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-social-btn"
                aria-label="Repositorio GitHub YakuApp"
              >
                <GithubIcon size={18} />
                <span>GitHub: diaz8a/YakuApp</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Secciones</h4>
            <ul className="footer-menu">
              <li><a href="#diagnostico">Diagnóstico del Nanay</a></li>
              <li><a href="#mapa">Mapa de Zonas Afectadas</a></li>
              <li><a href="#parametros">Calidad de Agua (ECA)</a></li>
              <li><a href="#soluciones">Pilares de Solución</a></li>
              <li><a href="#compromiso">Calculadora Ecológica</a></li>
              <li><a href="#denuncia">Directorio de Denuncia</a></li>
            </ul>
          </div>

          {/* Sources and Scientific Attribution */}
          <div className="footer-sources-col">
            <h4 className="footer-col-title">Fuentes y Referencias</h4>
            <ul className="footer-sources-list">
              <li>• OEFA - Organismo de Evaluación y Fiscalización Ambiental</li>
              <li>• SERNANP - Reserva Nacional Allpahuayo Mishana</li>
              <li>• FEMA Loreto - Fiscalía Especializada en Delitos Ambientales</li>
              <li>• EPS SEDALORETO S.A. - Monitoreo de Bocatoma</li>
              <li>• DICAPI - Dirección General de Capitanías y Guardacostas</li>
              <li>• Ley N° 31989 - Protección de Cabeceras de Cuenca</li>
            </ul>
          </div>
        </div>

        {/* Dedicated Creators Banner */}
        <div className="footer-creators-banner">
          <div className="creators-badge-pill">
            <Sparkles size={14} className="sparkle-icon" />
            <span>Creadores del Proyecto</span>
          </div>
          <div className="creators-group">
            <span className="creator-highlight">Cameron</span>
            <span className="creator-ampersand">&</span>
            <span className="creator-highlight">Pria</span>
          </div>
          <p className="creators-sub">
            Desarrollado con dedicación para la conservación y defensa del Río Nanay • Loreto, Perú
          </p>
        </div>

        <div className="footer-bottom-bar">
          <p className="copyright-text">
            © 2026 YakuApp | Creado por <strong>Cameron y Pria</strong>. Todos los derechos reservados.
          </p>
          <div className="footer-badge-clean">
            <Shield size={14} />
            <span>Por un Río Nanay libre de mercurio</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
