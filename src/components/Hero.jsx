import { MapPin, ShieldAlert, ArrowDown, AlertTriangle, Users, Droplets } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-badge">
          <AlertTriangle size={16} className="badge-icon-alert" />
          <span>Alerta Ambiental • Cuenca del Río Nanay, Loreto</span>
        </div>

        <h1 className="hero-title">
          Salvemos el <span className="highlight-gradient">Río Nanay</span>: <br />
          La Fuente de Vida de Iquitos en Peligro
        </h1>

        <p className="hero-description">
          El río Nanay provee el <strong>100% del agua potable</strong> para más de <strong>500,000 habitantes</strong> de Iquitos y alberga una biodiversidad amazónica inigualable. Hoy sus aguas negras enfrentan una amenaza crítica por <strong>dragas ilegales de oro, mercurio tóxico</strong>, hidrocarburos y contaminación plástica.
        </p>

        <div className="hero-cta-group">
          <a href="#mapa" className="btn-primary">
            <MapPin size={18} />
            <span>Ver Mapa de Zonas Afectadas</span>
          </a>
          <a href="#soluciones" className="btn-secondary">
            <ShieldAlert size={18} />
            <span>¿Cómo Podemos Reducirlo?</span>
          </a>
        </div>

        {/* Quick Impact Stats */}
        <div className="hero-stats-grid">
          <div className="stat-card">
            <div className="stat-icon-wrapper cyan">
              <Users size={22} />
            </div>
            <div className="stat-info">
              <span className="stat-number">+500,000</span>
              <span className="stat-label">Personas dependen de su agua</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper red">
              <AlertTriangle size={22} />
            </div>
            <div className="stat-info">
              <span className="stat-number">8x</span>
              <span className="stat-label">Mercurio sobre ECA en Alto Nanay</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper emerald">
              <Droplets size={22} />
            </div>
            <div className="stat-info">
              <span className="stat-number">100%</span>
              <span className="stat-label">Suministro Sedaloreto Iquitos</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper orange">
              <ShieldAlert size={22} />
            </div>
            <div className="stat-info">
              <span className="stat-number">+130</span>
              <span className="stat-label">Dragas ilegales intervenidas</span>
            </div>
          </div>
        </div>

        <a href="#diagnostico" className="scroll-indicator" aria-label="Ir al diagnóstico">
          <span>Conoce el problema a fondo</span>
          <ArrowDown size={18} className="scroll-arrow" />
        </a>
      </div>
    </section>
  );
}
