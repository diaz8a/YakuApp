import { Droplets, Shield, ExternalLink, Sparkles, Heart } from 'lucide-react';
import { INSTITUTIONAL_INFO } from '../data/observatorioData';

export default function InstitutionalFooter() {
  return (
    <footer className="institutional-footer-wrapper no-print">
      <div className="footer-inner-content">
        <div className="footer-top-columns">
          {/* Institutional Info */}
          <div className="footer-col-main">
            <div className="footer-brand-title-group">
              <div className="footer-logo-badge">
                <Droplets size={22} />
              </div>
              <div>
                <h4 className="footer-brand-name">{INSTITUTIONAL_INFO.name}</h4>
                <span className="footer-authority-text">{INSTITUTIONAL_INFO.authority}</span>
              </div>
            </div>
            <p className="footer-desc-text">
              Plataforma tecnológica de interoperabilidad geoespacial para la gestión integrada de los recursos hídricos en el Perú. Promueve la toma de decisiones basada en evidencia científica y datos abiertos.
            </p>
          </div>

          {/* Institutional Links */}
          <div className="footer-col-links">
            <h5 className="footer-col-heading">Sistemas Vinculados</h5>
            <ul className="footer-links-list">
              <li><a href="https://www.gob.pe/ana" target="_blank" rel="noreferrer">• Portal ANA (Autoridad Nacional del Agua)</a></li>
              <li><a href="https://www.senamhi.gob.pe" target="_blank" rel="noreferrer">• SENAMHI - Servicio Meteorológico</a></li>
              <li><a href="https://www.gob.pe/midagri" target="_blank" rel="noreferrer">• MIDAGRI - Ministerio de Desarrollo Agrario</a></li>
              <li><a href="https://www.gob.pe/minam" target="_blank" rel="noreferrer">• MINAM - Ministerio del Ambiente</a></li>
              <li><a href="https://snirh.ana.gob.pe" target="_blank" rel="noreferrer">• SNIRH - Sistema Nacional de Recursos Hídricos</a></li>
            </ul>
          </div>

          {/* Legal Framework & Creators */}
          <div className="footer-col-creators">
            <h5 className="footer-col-heading">Desarrollo y Creación</h5>
            <div className="footer-creator-card">
              <div className="creator-card-badge">
                <Sparkles size={14} className="sparkle-anim" />
                <span>Desarrollado por</span>
              </div>
              <h4 className="creator-names-text">Cameron & Pria</h4>
              <p className="creator-affiliation">
                Equipo Code Queens • Iniciativa de Innovación Cívica y Tecnológica para Loreto y el Perú
              </p>
            </div>
          </div>
        </div>

        <div className="footer-legal-bar">
          <p className="copyright-notice">
            © 2026 {INSTITUTIONAL_INFO.name} ({INSTITUTIONAL_INFO.acronym}) • Creado por <strong>Cameron y Pria</strong>. Ley N° 29338 de Recursos Hídricos.
          </p>
          <div className="footer-security-seal">
            <Shield size={14} />
            <span>Infraestructura Segura • Interoperabilidad OGC / WMS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
