import { useState, useEffect } from 'react';
import { 
  Droplets, Sun, Moon, Search, Bell, Download, 
  Menu, X, ShieldAlert, Layers, ExternalLink 
} from 'lucide-react';
import { INSTITUTIONAL_INFO, REAL_TIME_ALERTS } from '../data/observatorioData';

export default function HeaderTopBar({ 
  currentTheme, 
  onToggleTheme, 
  onOpenReportModal, 
  onSearchSelect, 
  mobileNavOpen, 
  setMobileNavOpen 
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [alertIndex, setAlertIndex] = useState(0);

  // Rotate alerts in the ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setAlertIndex((prev) => (prev + 1) % REAL_TIME_ALERTS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const activeAlert = REAL_TIME_ALERTS[alertIndex];

  return (
    <header className="institutional-header no-print">
      {/* Top Ministerial Identity Bar */}
      <div className="ministry-top-stripe">
        <div className="stripe-container">
          <div className="ministry-branding">
            <span className="gov-tag">ESTADO PERUANO</span>
            <span className="ministry-title">{INSTITUTIONAL_INFO.authority}</span>
          </div>
          <div className="stripe-right">
            <span className="system-status-indicator">
              <span className="pulse-dot"></span> Red Telemétrica Satelital Activa
            </span>
            <span className="version-pill">{INSTITUTIONAL_INFO.version}</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="header-main-bar">
        <div className="header-left">
          <button 
            className="mobile-sidebar-toggle"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            aria-label="Toggle menu lateral"
          >
            {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className="platform-logo-group">
            <div className="logo-shield">
              <Droplets className="shield-icon" size={26} />
            </div>
            <div className="logo-text">
              <h1 className="logo-main-title">{INSTITUTIONAL_INFO.name}</h1>
              <span className="logo-subtitle">{INSTITUTIONAL_INFO.subtitle}</span>
            </div>
          </div>
        </div>

        {/* Real-time Emergency Ticker */}
        <div className="header-alert-ticker">
          <div className="ticker-badge">
            <Bell size={14} className="bell-ring" />
            <span className="ticker-label">Alerta Hídrica:</span>
          </div>
          <div className="ticker-content">
            <span className={`alert-dot dot-${activeAlert.severity}`}></span>
            <span className="alert-cuenca">{activeAlert.cuenca}:</span>
            <span className="alert-msg">{activeAlert.message}</span>
          </div>
        </div>

        {/* Tools and Actions */}
        <div className="header-actions">
          {/* Theme Toggle Button */}
          <button 
            className="btn-header-tool theme-toggle-btn" 
            onClick={onToggleTheme}
            title={currentTheme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            aria-label="Toggle tema claro/oscuro"
          >
            {currentTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            <span className="tool-label">{currentTheme === 'dark' ? 'Claro' : 'Oscuro'}</span>
          </button>

          {/* Export Report PDF */}
          <button 
            className="btn-header-primary"
            onClick={onOpenReportModal}
            title="Exportar reporte de observatorio"
          >
            <Download size={16} />
            <span>Exportar Reporte</span>
          </button>
        </div>
      </div>
    </header>
  );
}
