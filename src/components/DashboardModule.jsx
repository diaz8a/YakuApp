import { useState } from 'react';
import { 
  Activity, Landmark, Droplets, Database, Mountain, ShieldCheck, 
  Waves, Gauge, FileCheck, RefreshCw, Users, Layers, Filter 
} from 'lucide-react';

export const DASHBOARD_13_METRICS = [
  {
    id: 'm1',
    title: 'Presas Registradas',
    category: 'Infraestructura',
    value: '739',
    unit: 'presas',
    trend: '+4 nuevas en 2026',
    sparkline: [40, 48, 55, 62, 70, 78, 85],
    status: 'good',
    description: 'Inventario Nacional de Presas mayores y medianas con control de volumen.'
  },
  {
    id: 'm2',
    title: 'Infraestructura Hidráulica Mayor',
    category: 'Infraestructura',
    value: '1,450',
    unit: 'estructuras',
    trend: '+3.5% modernizadas',
    sparkline: [60, 64, 68, 72, 79, 85, 92],
    status: 'good',
    description: 'Bocatomas, canales principales de derivación, partidores y sifones.'
  },
  {
    id: 'm3',
    title: 'Pozos Inventariados',
    category: 'Aguas Subterráneas',
    value: '38,200',
    unit: 'pozos',
    trend: '+1,240 este año',
    sparkline: [30, 42, 55, 68, 75, 88, 95],
    status: 'good',
    description: 'Censo y monitoreo piezométrico de aguas subterráneas costeras y andinas.'
  },
  {
    id: 'm4',
    title: 'Superficie Glaciar Monitoreada',
    category: 'Criosfera y Fuentes',
    value: '1,058',
    unit: 'km²',
    trend: '-1.4% anual',
    sparkline: [95, 88, 80, 72, 65, 58, 50],
    status: 'critical',
    description: 'Retroceso glaciar en 18 cordilleras nevadas por cambio climático.'
  },
  {
    id: 'm5',
    title: 'Defensas Ribereñas Construidas',
    category: 'Infraestructura',
    value: '482',
    unit: 'km lineales',
    trend: '+38 km concluidos',
    sparkline: [35, 45, 52, 60, 72, 80, 90],
    status: 'good',
    description: 'Enrocados y muros de contención para protección ante desbordes.'
  },
  {
    id: 'm6',
    title: 'Ríos Monitoreados con Aforo',
    category: 'Monitoreo Fluvial',
    value: '120',
    unit: 'ríos principales',
    trend: '94% cobertura cuencas',
    sparkline: [50, 58, 65, 75, 82, 90, 94],
    status: 'good',
    description: 'Red hidrométrica con aforos continuos y estaciones telemétricas.'
  },
  {
    id: 'm7',
    title: 'Embalses Mayores Monitoreados',
    category: 'Infraestructura',
    value: '52',
    unit: 'embalses',
    trend: 'Niveles diarios',
    sparkline: [70, 72, 75, 78, 80, 84, 88],
    status: 'good',
    description: 'Monitoreo batimétrico y de sedimentación en presas reguladas.'
  },
  {
    id: 'm8',
    title: 'Acuíferos Monitoreados',
    category: 'Aguas Subterráneas',
    value: '42',
    unit: 'acuíferos',
    trend: '14 en veda por estrés',
    sparkline: [40, 44, 46, 50, 52, 55, 58],
    status: 'warning',
    description: 'Vigilancia de niveles freáticos, salinidad e intrusión marina en la costa.'
  },
  {
    id: 'm9',
    title: 'Derechos de Uso de Agua (RADA)',
    category: 'Gobernanza',
    value: '492,800',
    unit: 'licencias emitidas',
    trend: '+4,200 formalizadas',
    sparkline: [60, 68, 75, 80, 88, 92, 98],
    status: 'good',
    description: 'Licencias, permisos y autorizaciones de uso de agua superficial y subterránea.'
  },
  {
    id: 'm10',
    title: 'Vertimientos Industriales Autorizados',
    category: 'Calidad y Saneamiento',
    value: '1,845',
    unit: 'autorizaciones',
    trend: 'Fiscalización continua',
    sparkline: [55, 60, 65, 70, 75, 80, 85],
    status: 'good',
    description: 'Autorizaciones de vertimiento de aguas residuales tratadas bajo VMA.'
  },
  {
    id: 'm11',
    title: 'Reúso de Aguas Residuales Tratadas',
    category: 'Calidad y Saneamiento',
    value: '184.2',
    unit: 'MMC/año',
    trend: '+12% respecto a 2025',
    sparkline: [30, 40, 52, 65, 75, 88, 100],
    status: 'good',
    description: 'Aprovechamiento de efluentes tratados de PTAR para riego y minería.'
  },
  {
    id: 'm12',
    title: 'Consejos de Recursos Hídricos (CRHC)',
    category: 'Gobernanza',
    value: '14',
    unit: 'consejos activos',
    trend: '3 en formación',
    sparkline: [4, 6, 8, 10, 12, 13, 14],
    status: 'good',
    description: 'Espacios de concertación multisectorial y gobernanza en cuencas piloto.'
  },
  {
    id: 'm13',
    title: 'Juntas de Usuarios de Agua',
    category: 'Gobernanza',
    value: '128',
    unit: 'juntas',
    trend: '1,560 comisiones',
    sparkline: [80, 85, 90, 95, 100, 108, 128],
    status: 'good',
    description: 'Organizaciones de usuarios que gestionan la operación y mantenimiento de canales.'
  }
];

export default function DashboardModule() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [showAllMetrics, setShowAllMetrics] = useState(false);

  const categories = ['Todos', 'Infraestructura', 'Aguas Subterráneas', 'Criosfera y Fuentes', 'Monitoreo Fluvial', 'Gobernanza', 'Calidad y Saneamiento'];

  const filteredMetrics = selectedCategory === 'Todos'
    ? DASHBOARD_13_METRICS
    : DASHBOARD_13_METRICS.filter(m => m.category === selectedCategory);

  const visibleMetrics = selectedCategory === 'Todos' && !showAllMetrics
    ? filteredMetrics.slice(0, 6)
    : filteredMetrics;

  return (
    <div className="dashboard-module-container">
      {/* Module Header */}
      <div className="module-intro-header">
        <div className="intro-badge">
          <Activity size={16} />
          <span>Panel de Control Nacional • Tipo Power BI / ArcGIS</span>
        </div>
        <h2 className="module-title">Dashboard de Indicadores Hídricos Clave</h2>
        <p className="module-subtitle">
          Monitoreo unificado de las 13 variables estratégicas de infraestructura, fuentes naturales, gobernanza y calidad del agua en el Perú.
        </p>

        {/* Category Filter Pills */}
        <div className="category-filter-pills">
          {categories.map(cat => (
            <button
              key={cat}
              className={`cat-pill-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Metrics Dynamic Grid (Chunked for low cognitive load) */}
      <div className="dashboard-cards-grid">
        {visibleMetrics.map(metric => {
          const isCritical = metric.status === 'critical';
          const isWarning = metric.status === 'warning';

          return (
            <div 
              key={metric.id} 
              className={`metric-dashboard-card ${isCritical ? 'card-critical' : isWarning ? 'card-warning' : 'card-good'}`}
            >
              <div className="card-top-meta">
                <span className="metric-category-tag">{metric.category}</span>
                <span className={`metric-status-tag status-${metric.status}`}>
                  {metric.trend}
                </span>
              </div>

              <h4 className="metric-card-title">{metric.title}</h4>

              <div className="metric-value-display">
                <span className="value-digits">{metric.value}</span>
                <span className="value-unit">{metric.unit}</span>
              </div>

              {/* Sparkline Visual Mini-Chart */}
              <div className="sparkline-wrapper">
                <svg className="sparkline-svg" viewBox="0 0 100 24" preserveAspectRatio="none">
                  <polyline
                    fill="none"
                    stroke={isCritical ? '#ef4444' : isWarning ? '#f59e0b' : '#06b6d4'}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={metric.sparkline.map((val, i) => `${(i / (metric.sparkline.length - 1)) * 100},${24 - (val / 100) * 20}`).join(' ')}
                  />
                </svg>
                <span className="sparkline-label">Tendencia histórica</span>
              </div>

              <p className="metric-card-desc">{metric.description}</p>
            </div>
          );
        })}
      </div>

      {selectedCategory === 'Todos' && filteredMetrics.length > 6 && (
        <div className="section-expand-footer">
          <button
            type="button"
            className="btn-expand-section"
            onClick={() => setShowAllMetrics(prev => !prev)}
          >
            {showAllMetrics
              ? 'Mostrar resumen (6 indicadores principales)'
              : `Ver los ${filteredMetrics.length} indicadores completos (+${filteredMetrics.length - 6})`}
          </button>
        </div>
      )}
    </div>
  );
}
