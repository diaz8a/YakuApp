import { 
  Home, Map, LayoutDashboard, Waves, TestTube2, 
  AlertTriangle, PieChart, ShieldCheck, FileSpreadsheet, 
  Layers 
} from 'lucide-react';

export const OBSERVATORY_MODULES = [
  { id: 'inicio', shortLabel: 'Inicio', label: 'Inicio y Resumen', icon: Home, badge: 'Principal' },
  { id: 'mapa-gis', shortLabel: 'Mapa GIS', label: 'Mapa Interactivo GIS', icon: Map, badge: 'GIS 10 Capas' },
  { id: 'dashboard', shortLabel: 'Indicadores', label: 'Dashboard Indicadores', icon: LayoutDashboard, badge: '13 KPIs' },
  { id: 'cantidad', shortLabel: 'Caudales', label: 'Cantidad y Caudales', icon: Waves, badge: 'Tiempo Real' },
  { id: 'calidad', shortLabel: 'Calidad', label: 'Calidad de Agua', icon: TestTube2, badge: 'ECA-Agua' },
  { id: 'amenazas', shortLabel: 'Amenazas', label: 'Amenazas y Riesgos', icon: AlertTriangle, badge: 'Alertas' },
  { id: 'demanda', shortLabel: 'Demanda', label: 'Demanda y Balance', icon: PieChart, badge: 'Sectores' },
  { id: 'gestion', shortLabel: 'Gestión', label: 'Gestión e Inversión', icon: ShieldCheck, badge: 'Proyectos' },
  { id: 'analisis', shortLabel: 'Análisis', label: 'Análisis y Reportes', icon: FileSpreadsheet, badge: 'Exportar' }
];

export default function SidebarNav({ activeModule, onSelectModule, mobileNavOpen, setMobileNavOpen }) {
  const handleSelect = (id) => {
    onSelectModule(id);
    if (setMobileNavOpen) setMobileNavOpen(false);
  };

  return (
    <aside
      className={`institutional-sidebar observatorio-modules-overlay no-print ${mobileNavOpen ? 'mobile-open' : ''}`}
      aria-label="Módulos del Observatorio"
    >
      <div className="sidebar-inner modules-overlay-inner">
        <div className="sidebar-section-title modules-overlay-title">
          <Layers size={14} />
          <span>Módulos del Observatorio</span>
        </div>

        <nav className="sidebar-menu modules-overlay-nav">
          {OBSERVATORY_MODULES.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`sidebar-nav-item modules-overlay-item ${isActive ? 'active' : ''}`}
                onClick={() => handleSelect(item.id)}
              >
                <span className="nav-item-icon-box">
                  <Icon size={16} />
                </span>
                <span className="nav-item-text">
                  <span className="nav-label">{item.label}</span>
                </span>
                {item.badge && (
                  <span className={`nav-badge ${isActive ? 'badge-active' : ''}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
