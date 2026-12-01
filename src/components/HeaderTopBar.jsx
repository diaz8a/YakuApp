import { useState, useEffect, useRef } from 'react';
import { 
  Droplets, Sun, Moon, Bell, Download, 
  Menu, X 
} from 'lucide-react';
import { INSTITUTIONAL_INFO, REAL_TIME_ALERTS } from '../data/observatorioData';
import { OBSERVATORY_MODULES } from './SidebarNav';

const TICKER_SPEED_PX_PER_SEC = 70;

export default function HeaderTopBar({ 
  currentTheme, 
  onToggleTheme, 
  onOpenReportModal, 
  activeModule,
  onSelectModule,
  onFocusPointOnMap,
  mobileNavOpen, 
  setMobileNavOpen,
  alerts = REAL_TIME_ALERTS,
  alertsMeta
}) {
  const activeAlerts = alerts?.length ? alerts : REAL_TIME_ALERTS;
  const marqueeAlerts = [...activeAlerts, ...activeAlerts];
  const trackRef = useRef(null);
  const [marqueeDurationSec, setMarqueeDurationSec] = useState(() =>
    Math.max(90, activeAlerts.length * 14)
  );

  // Keep marquee linear velocity consistent regardless of how many live alerts load
  useEffect(() => {
    const updateDuration = () => {
      const trackEl = trackRef.current;
      if (!trackEl) return;
      const halfWidth = trackEl.scrollWidth / 2;
      if (halfWidth > 0) {
        setMarqueeDurationSec(Math.max(45, Math.round(halfWidth / TICKER_SPEED_PX_PER_SEC)));
      }
    };

    updateDuration();

    if (typeof ResizeObserver !== 'undefined' && trackRef.current) {
      const observer = new ResizeObserver(updateDuration);
      observer.observe(trackRef.current);
      return () => observer.disconnect();
    }
  }, [activeAlerts]);

  const handleNavClick = (moduleId) => {
    if (onSelectModule) onSelectModule(moduleId);
    if (setMobileNavOpen) setMobileNavOpen(false);
  };

  return (
    <header className="institutional-header no-print">
      {/* Slim Top Institutional & Moving Live Alert Marquee */}
      <div className="ministry-top-stripe">
        <div className="stripe-container">
          <div className="ministry-branding">
            <span className="gov-tag">OHI-PERÚ</span>
            <span className="ministry-title">{INSTITUTIONAL_INFO.authority}</span>
          </div>

          <div
            className="header-alert-ticker"
            title={alertsMeta?.lastUpdated ? `Fuente: Copernicus GloFAS • Actualizado: ${alertsMeta.lastUpdated} (Haz clic en cualquier alerta para ir al mapa)` : 'Haz clic en una alerta para ubicarla en el mapa'}
          >
            <span className="ticker-badge">
              <Bell size={12} className="bell-ring" />
              <span className="ticker-label">
                {alertsMeta?.source === 'live' ? 'GloFAS En Vivo' : 'Alerta Hídrica'}
              </span>
            </span>
            <div className="ticker-marquee-viewport">
              <div
                ref={trackRef}
                className="ticker-marquee-track"
                style={{ animationDuration: `${marqueeDurationSec}s` }}
              >
                {marqueeAlerts.map((item, idx) => (
                  <button
                    key={`${item.id}-${idx}`}
                    type="button"
                    className="ticker-marquee-item"
                    onClick={() => {
                      if (item.pointId && onFocusPointOnMap) {
                        onFocusPointOnMap(item.pointId);
                      } else {
                        handleNavClick('amenazas');
                      }
                    }}
                  >
                    <span className={`alert-dot dot-${item.severity}`}></span>
                    <span className="alert-cuenca">{item.cuenca}</span>
                    {item.caudalActual && (
                      <span className="alert-discharge-tag">{item.caudalActual}</span>
                    )}
                    <span className="alert-msg">{item.message}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="stripe-right">
            <span className="system-status-indicator">
              <span className="pulse-dot"></span> Red Activa
            </span>
            <span className="version-pill">{INSTITUTIONAL_INFO.version}</span>
          </div>
        </div>
      </div>

      {/* Conventional Single-Row Landing Navbar */}
      <div className="header-main-bar">
        <div className="header-left">
          <button 
            type="button"
            className="mobile-sidebar-toggle"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            aria-label="Abrir menú de navegación"
          >
            {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <button
            type="button"
            className="platform-logo-group"
            onClick={() => handleNavClick('inicio')}
          >
            <div className="logo-shield">
              <Droplets className="shield-icon" size={22} />
            </div>
            <div className="logo-text">
              <h1 className="logo-main-title">{INSTITUTIONAL_INFO.name}</h1>
              <span className="logo-subtitle">Recursos Hídricos del Perú</span>
            </div>
          </button>
        </div>

        {/* Summarized Navigation Links inside Header */}
        <nav className="landing-header-nav" aria-label="Módulos del Observatorio">
          {OBSERVATORY_MODULES.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`landing-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
                title={item.label}
              >
                <Icon size={14} className="landing-nav-icon" />
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Tools and Actions */}
        <div className="header-actions">
          {/* Single Theme Toggle Button */}
          <button
            type="button"
            className={`theme-toggle-btn ${currentTheme === 'light' ? 'is-light' : 'is-dark'}`}
            onClick={onToggleTheme}
            title={currentTheme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            aria-label={currentTheme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            aria-pressed={currentTheme === 'light'}
          >
            {currentTheme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            <span className="theme-toggle-label">
              {currentTheme === 'dark' ? 'Claro' : 'Oscuro'}
            </span>
          </button>

          {/* Export Report PDF */}
          <button 
            type="button"
            className="btn-header-primary"
            onClick={onOpenReportModal}
            title="Exportar reporte de observatorio"
          >
            <Download size={15} />
            <span>Exportar</span>
          </button>
        </div>
      </div>
    </header>
  );
}
