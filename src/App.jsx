import { useState, useEffect, useCallback } from 'react';
import HeaderTopBar from './components/HeaderTopBar';
import SidebarNav from './components/SidebarNav';
import HomeOverview from './components/HomeOverview';
import GisMapModule from './components/GisMapModule';
import DashboardModule from './components/DashboardModule';
import WaterQuantityModule from './components/WaterQuantityModule';
import WaterQualityModule from './components/WaterQualityModule';
import WaterThreatsModule from './components/WaterThreatsModule';
import WaterDemandModule from './components/WaterDemandModule';
import WaterGovernanceModule from './components/WaterGovernanceModule';
import AdvancedAnalyticsModule from './components/AdvancedAnalyticsModule';
import InstitutionalFooter from './components/InstitutionalFooter';
import ReportModal from './components/ReportModal';
import WaterWaveBorders from './components/WaterWaveBorders';
import GloFASLiveWidget from './components/GloFASLiveWidget';
import { REAL_TIME_ALERTS } from './data/observatorioData';
import { fetchLiveHydricAlerts } from './services/hydricAlertsService';
import './App.css';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('ohi_theme') || 'dark';
  });

  const [activeModule, setActiveModule] = useState('inicio');
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [focusedPointRequest, setFocusedPointRequest] = useState(null);

  const [liveAlerts, setLiveAlerts] = useState(REAL_TIME_ALERTS);
  const [livePointMetrics, setLivePointMetrics] = useState({});
  const [alertsMeta, setAlertsMeta] = useState({
    source: 'fallback',
    lastUpdated: null,
    loading: true
  });

  const loadLiveAlerts = useCallback(async (forceRefresh = false) => {
    setAlertsMeta((prev) => ({ ...prev, loading: true }));
    try {
      const result = await fetchLiveHydricAlerts(forceRefresh);
      setLiveAlerts(result.alerts);
      setLivePointMetrics(result.pointMetrics);
      setAlertsMeta({
        source: result.source,
        lastUpdated: result.lastUpdated,
        loading: false
      });
    } catch {
      setAlertsMeta((prev) => ({
        source: prev.source === 'live' ? 'live' : 'fallback',
        lastUpdated: prev.lastUpdated,
        loading: false
      }));
    }
  }, []);

  useEffect(() => {
    loadLiveAlerts(false);
  }, [loadLiveAlerts]);

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ohi_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const scrollToSection = useCallback((sectionId) => {
    setActiveModule(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const focusPointOnMap = useCallback((pointId) => {
    if (pointId) {
      setFocusedPointRequest({ id: pointId, ts: Date.now() });
    }
    scrollToSection('mapa-gis');
  }, [scrollToSection]);

  // Scrollspy: highlight header link matching the section currently in view
  useEffect(() => {
    const sectionIds = [
      'inicio',
      'mapa-gis',
      'dashboard',
      'cantidad',
      'calidad',
      'amenazas',
      'demanda',
      'gestion',
      'analisis'
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveModule(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -62% 0px',
        threshold: [0.05, 0.2, 0.4]
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="ohi-app-layout">
      {/* Subtle realistic aquatic borders */}
      <WaterWaveBorders />

      {/* Top Conventional Landing Header (+ Mobile Dropdown) */}
      <div className="ohi-top-overlay-stack no-print">
        <HeaderTopBar
          currentTheme={theme}
          onToggleTheme={toggleTheme}
          onOpenReportModal={() => setReportModalOpen(true)}
          activeModule={activeModule}
          onSelectModule={scrollToSection}
          onFocusPointOnMap={focusPointOnMap}
          mobileNavOpen={mobileNavOpen}
          setMobileNavOpen={setMobileNavOpen}
          alerts={liveAlerts}
          alertsMeta={alertsMeta}
        />

        <SidebarNav
          activeModule={activeModule}
          onSelectModule={scrollToSection}
          mobileNavOpen={mobileNavOpen}
          setMobileNavOpen={setMobileNavOpen}
        />
      </div>

      {/* Main Single-Page Landing Sections */}
      <div className="ohi-main-workspace">
        <main className="ohi-module-viewport ohi-single-page-flow">
          <section id="inicio" className="landing-page-section landing-section-hero">
            <HomeOverview onNavigate={scrollToSection} />
          </section>

          <section id="mapa-gis" className="landing-page-section">
            <GisMapModule
              livePointMetrics={livePointMetrics}
              alertsMeta={alertsMeta}
              onRefreshAlerts={() => loadLiveAlerts(true)}
              focusedPointRequest={focusedPointRequest}
            />
          </section>

          <section id="dashboard" className="landing-page-section">
            <DashboardModule />
          </section>

          <section id="cantidad" className="landing-page-section">
            <WaterQuantityModule />
          </section>

          <section id="calidad" className="landing-page-section">
            <WaterQualityModule />
          </section>

          <section id="amenazas" className="landing-page-section">
            <WaterThreatsModule
              alerts={liveAlerts}
              alertsMeta={alertsMeta}
              onRefreshAlerts={() => loadLiveAlerts(true)}
            />
          </section>

          <section id="demanda" className="landing-page-section">
            <WaterDemandModule />
          </section>

          <section id="gestion" className="landing-page-section">
            <WaterGovernanceModule />
          </section>

          <section id="analisis" className="landing-page-section">
            <AdvancedAnalyticsModule />
          </section>
        </main>
      </div>

      {/* Institutional Footer */}
      <InstitutionalFooter />

      {/* Floating Draggable GloFAS En Vivo Widget */}
      <GloFASLiveWidget
        alerts={liveAlerts}
        alertsMeta={alertsMeta}
        onRefreshAlerts={() => loadLiveAlerts(true)}
        onFocusPointOnMap={focusPointOnMap}
        onGoToThreats={() => scrollToSection('amenazas')}
      />

      {/* Export Report Dialog Modal */}
      <ReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
      />
    </div>
  );
}
