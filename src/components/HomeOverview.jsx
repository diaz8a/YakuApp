import { useState, useEffect } from 'react';
import { 
  ChevronLeft, ChevronRight, Map, ArrowRight, ShieldCheck, 
  Database, Activity, Waves, Droplet, Layers, FileText 
} from 'lucide-react';
import { HIGHLIGHT_CAROUSEL, NATIONAL_KPIS, INSTITUTIONAL_INFO } from '../data/observatorioData';

export default function HomeOverview({ onNavigate }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showAllKpis, setShowAllKpis] = useState(false);

  // Auto advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HIGHLIGHT_CAROUSEL.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const slide = HIGHLIGHT_CAROUSEL[currentSlide];
  const visibleKpis = showAllKpis ? NATIONAL_KPIS : NATIONAL_KPIS.slice(0, 4);

  return (
    <div className="home-overview-container">
      {/* 1. Hero Principal con Carrusel de Cuencas y Embalses */}
      <section className="institutional-hero-banner">
        <div 
          className="hero-carousel-background"
          style={{ backgroundImage: `url(${slide.imageUrl})` }}
        >
          <div className="hero-gradient-overlay"></div>
        </div>

        <div className="hero-carousel-content">
          <div className="carousel-meta-badge">
            <span className="badge-category">{slide.category}</span>
            <span className="badge-location">{slide.location}</span>
          </div>

          <h2 className="carousel-title">{slide.title}</h2>
          <p className="carousel-stats">{slide.stats}</p>
          <p className="carousel-description">{slide.description}</p>

          <div className="carousel-actions-row">
            <button className="btn-hero-primary" onClick={() => onNavigate('mapa-gis')}>
              <Map size={18} />
              <span>Explorar en Mapa GIS</span>
            </button>
            <button className="btn-hero-secondary" onClick={() => onNavigate('dashboard')}>
              <Activity size={18} />
              <span>Ver Panel de Indicadores</span>
            </button>
          </div>

          {/* Carousel Navigation Controls */}
          <div className="carousel-controls-bar">
            <div className="carousel-indicators">
              {HIGHLIGHT_CAROUSEL.map((item, idx) => (
                <button
                  key={item.id}
                  className={`carousel-dot ${currentSlide === idx ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Ver diapositiva ${idx + 1}: ${item.title}`}
                ></button>
              ))}
            </div>

            <div className="carousel-arrows">
              <button 
                className="carousel-arrow-btn"
                onClick={() => setCurrentSlide((prev) => (prev - 1 + HIGHLIGHT_CAROUSEL.length) % HIGHLIGHT_CAROUSEL.length)}
                aria-label="Diapositiva anterior"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                className="carousel-arrow-btn"
                onClick={() => setCurrentSlide((prev) => (prev + 1) % HIGHLIGHT_CAROUSEL.length)}
                aria-label="Diapositiva siguiente"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Resumen de KPIs Nacionales */}
      <section className="national-kpis-section">
        <div className="section-title-bar">
          <div>
            <h3 className="section-heading">Indicadores Clave de los Recursos Hídricos Nacionales</h3>
            <p className="section-subheading">Resumen prioritario de infraestructura natural e hidráulica del territorio peruano</p>
          </div>
          <div className="section-actions-inline">
            <button
              type="button"
              className="btn-expand-section"
              onClick={() => setShowAllKpis((prev) => !prev)}
            >
              {showAllKpis ? 'Mostrar resumen (4)' : `Ver los ${NATIONAL_KPIS.length} indicadores`}
            </button>
            <button className="btn-link-action" onClick={() => onNavigate('dashboard')}>
              <span>Panel completo</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="kpis-grid-container">
          {visibleKpis.map((kpi) => (
            <div key={kpi.id} className="kpi-metric-card">
              <div className="kpi-top-row">
                <span className="kpi-label">{kpi.label}</span>
                <span className={`kpi-trend-pill ${kpi.status}`}>
                  {kpi.trend}
                </span>
              </div>
              <div className="kpi-value-row">
                <span className="kpi-number">{kpi.value}</span>
                <span className="kpi-unit">{kpi.unit}</span>
              </div>
              <p className="kpi-detail">{kpi.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Presentación Institucional y Acceso Rápido a Módulos */}
      <section className="institutional-presentation-section">
        <div className="presentation-grid">
          <div className="presentation-text-card">
            <span className="presentation-tag">Marco Rector y Propósito</span>
            <h3 className="presentation-title">
              Plataforma Estratégica de Apoyo a la Toma de Decisiones Hídricas
            </h3>
            <p className="presentation-paragraph">
              El <strong>Observatorio Hídrico Inteligente (OHI-PERÚ)</strong> integra y homologa los datos geoespaciales de las 159 cuencas hidrográficas del país. Conecta en tiempo real la información de estaciones hidrométricas, niveles de embalses, monitoreo de calidad del agua y análisis de vulnerabilidad climática.
            </p>
            <p className="presentation-paragraph">
              Diseñado bajo estándares internacionales OGC (Open Geospatial Consortium) para servir a organismos públicos, gobiernos regionales, comités de cuenca, juntas de regantes, investigadores y a la ciudadanía.
            </p>

            <div className="presentation-features-list">
              <div className="feature-item">
                <ShieldCheck className="feat-icon" size={20} />
                <span>Interoperabilidad con ANA, SENAMHI, MINAM y Gobiernos Regionales</span>
              </div>
              <div className="feature-item">
                <Database className="feat-icon" size={20} />
                <span>Formatos abiertos GeoJSON, Shapefiles, WMS/WFS y APIs REST</span>
              </div>
              <div className="feature-item">
                <Activity className="feat-icon" size={20} />
                <span>Sistemas de alerta temprana ante sequías, avenidas extraordinarias y huaicos</span>
              </div>
            </div>
          </div>

          {/* Quick Module Navigation Cards */}
          <div className="modules-quick-access">
            <h4 className="quick-access-title">Acceso Directo a Datasets y Módulos</h4>

            <div className="quick-cards-grid">
              <div className="module-card-tile" onClick={() => onNavigate('mapa-gis')}>
                <div className="tile-icon-box cyan">
                  <Map size={22} />
                </div>
                <div className="tile-info">
                  <h5>Mapa GIS 10 Capas</h5>
                  <p>Ríos, embalses, pozos, fajas marginales e infraestructura</p>
                </div>
                <ChevronRight size={18} className="tile-arrow" />
              </div>

              <div className="module-card-tile" onClick={() => onNavigate('cantidad')}>
                <div className="tile-icon-box blue">
                  <Waves size={22} />
                </div>
                <div className="tile-info">
                  <h5>Cantidad y Caudales</h5>
                  <p>Aforos en tiempo real, cotas de presas y estiajes</p>
                </div>
                <ChevronRight size={18} className="tile-arrow" />
              </div>

              <div className="module-card-tile" onClick={() => onNavigate('calidad')}>
                <div className="tile-icon-box emerald">
                  <Droplet size={22} />
                </div>
                <div className="tile-info">
                  <h5>Calidad de Agua</h5>
                  <p>Monitoreo físico-químico y cumplimiento de estándares ECA</p>
                </div>
                <ChevronRight size={18} className="tile-arrow" />
              </div>

              <div className="module-card-tile" onClick={() => onNavigate('demanda')}>
                <div className="tile-icon-box purple">
                  <Layers size={22} />
                </div>
                <div className="tile-info">
                  <h5>Demanda y Balance</h5>
                  <p>Sectores de uso: agrario, poblacional, minero e hidroenergético</p>
                </div>
                <ChevronRight size={18} className="tile-arrow" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
