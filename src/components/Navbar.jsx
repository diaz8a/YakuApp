import { useState, useEffect } from 'react';
import { Droplets, MapPin, Activity, ShieldAlert, CheckSquare, PhoneCall, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar-fixed ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#" className="nav-brand">
          <div className="brand-icon-wrapper">
            <Droplets className="brand-icon" size={24} />
          </div>
          <div className="brand-text">
            <span className="brand-title">YakuApp</span>
            <span className="brand-subtitle">Río Nanay • Loreto</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="nav-links">
          <a href="#diagnostico" className="nav-item">
            <Activity size={16} />
            <span>Diagnóstico</span>
          </a>
          <a href="#mapa" className="nav-item">
            <MapPin size={16} />
            <span>Mapa de Zonas</span>
          </a>
          <a href="#parametros" className="nav-item">
            <Droplets size={16} />
            <span>Calidad de Agua</span>
          </a>
          <a href="#soluciones" className="nav-item">
            <ShieldAlert size={16} />
            <span>¿Cómo Reducirlo?</span>
          </a>
          <a href="#compromiso" className="nav-item">
            <CheckSquare size={16} />
            <span>Compromiso</span>
          </a>
        </div>

        {/* Action Button */}
        <div className="nav-actions">
          <a href="#denuncia" className="btn-alert">
            <PhoneCall size={16} />
            <span>Línea FEMA</span>
          </a>
          <button 
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <a href="#diagnostico" onClick={() => setMobileMenuOpen(false)}>Diagnóstico y Contexto</a>
          <a href="#mapa" onClick={() => setMobileMenuOpen(false)}>Mapa de Zonas Afectadas</a>
          <a href="#parametros" onClick={() => setMobileMenuOpen(false)}>Calidad de Agua (ECA)</a>
          <a href="#soluciones" onClick={() => setMobileMenuOpen(false)}>Planes y Soluciones</a>
          <a href="#compromiso" onClick={() => setMobileMenuOpen(false)}>Calculadora de Compromiso</a>
          <a href="#denuncia" className="mobile-alert-btn" onClick={() => setMobileMenuOpen(false)}>
            <PhoneCall size={16} /> Denunciar Dragas Ilegales
          </a>
        </div>
      )}
    </nav>
  );
}
