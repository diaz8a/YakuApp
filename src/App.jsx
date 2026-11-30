import { useState, useEffect } from 'react';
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
import './App.css';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('ohi_theme') || 'dark';
  });

  const [activeModule, setActiveModule] = useState('inicio');
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ohi_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Scroll to top when changing modules
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeModule]);

  return (
    <div className="ohi-app-layout">
      {/* Subtle realistic aquatic borders */}
      <WaterWaveBorders />

      {/* Top Ministerial Bar & Alerts Ticker */}
      <HeaderTopBar
        currentTheme={theme}
        onToggleTheme={toggleTheme}
        onOpenReportModal={() => setReportModalOpen(true)}
        mobileNavOpen={mobileNavOpen}
        setMobileNavOpen={setMobileNavOpen}
      />

      {/* Main Workspace: Sidebar + Dynamic Module */}
      <div className="ohi-main-workspace">
        <SidebarNav
          activeModule={activeModule}
          onSelectModule={setActiveModule}
          mobileNavOpen={mobileNavOpen}
          setMobileNavOpen={setMobileNavOpen}
        />

        <main className="ohi-module-viewport">
          {activeModule === 'inicio' && <HomeOverview onNavigate={setActiveModule} />}
          {activeModule === 'mapa-gis' && <GisMapModule />}
          {activeModule === 'dashboard' && <DashboardModule />}
          {activeModule === 'cantidad' && <WaterQuantityModule />}
          {activeModule === 'calidad' && <WaterQualityModule />}
          {activeModule === 'amenazas' && <WaterThreatsModule />}
          {activeModule === 'demanda' && <WaterDemandModule />}
          {activeModule === 'gestion' && <WaterGovernanceModule />}
          {activeModule === 'analisis' && <AdvancedAnalyticsModule />}
        </main>
      </div>

      {/* Institutional Footer */}
      <InstitutionalFooter />

      {/* Export Report Dialog Modal */}
      <ReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
      />
    </div>
  );
}
