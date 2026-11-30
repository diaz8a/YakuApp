import { 
  Home, Map, LayoutDashboard, Waves, TestTube2, 
  AlertTriangle, PieChart, ShieldCheck, FileSpreadsheet, 
  Sparkles, ChevronRight 
} from 'lucide-react';

export default function SidebarNav({ activeModule, onSelectModule, mobileNavOpen, setMobileNavOpen }) {
  const menuItems = [
    { id: 'inicio', label: 'Inicio y Resumen', icon: Home, badge: 'Principal' },
    { id: 'mapa-gis', label: 'Mapa Interactivo GIS', icon: Map, badge: 'GIS 10 Capas' },
    { id: 'dashboard', label: 'Dashboard Indicadores', icon: LayoutDashboard, badge: '13 KPIs' },
    { id: 'cantidad', label: 'Cantidad y Caudales', icon: Waves, badge: 'Tiempo Real' },
    { id: 'calidad', label: 'Calidad de Agua', icon: TestTube2, badge: 'ECA-Agua' },
    { id: 'amenazas', label: 'Amenazas y Riesgos', icon: AlertTriangle, badge: 'Alertas' },
    { id: 'demanda', label: 'Demanda y Balance', icon: PieChart, badge: 'Sectores' },
    { id: 'gestion', label: 'Gestión e Inversión', icon: ShieldCheck, badge: 'Proyectos' },
    { id: 'analisis', label: 'Análisis y Reportes', icon: FileSpreadsheet, badge: 'Exportar' }
  ];

  const handleSelect = (id) => {
    onSelectModule(id);
    if (setMobileNavOpen) setMobileNavOpen(false);
  };

  return (
    <aside className={`institutional-sidebar no-print ${mobileNavOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-inner">
        <div className="sidebar-section-title">
          <span>Módulos del Observatorio</span>
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleSelect(item.id)}
              >
                <div className="nav-item-icon-box">
                  <Icon size={18} />
                </div>
                <div className="nav-item-text">
                  <span className="nav-label">{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`nav-badge ${isActive ? 'badge-active' : ''}`}>
                    {item.badge}
                  </span>
                )}
                <ChevronRight size={14} className="nav-arrow" />
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer Info */}
        <div className="sidebar-footer-box">
          <div className="sidebar-creators-tag">
            <Sparkles size={14} className="sparkle-icon" />
            <span>Desarrollo: <strong>Cameron y Pria</strong></span>
          </div>
          <p className="sidebar-credits-sub">
            Iniciativa Code Queens • Monitoreo de Recursos Hídricos del Perú
          </p>
        </div>
      </div>
    </aside>
  );
}
