import { useState } from 'react';
import { AlertTriangle, CloudRain, Flame, Mountain, Waves, ShieldAlert, Radio, RefreshCw } from 'lucide-react';
import { REAL_TIME_ALERTS } from '../data/observatorioData';

export const THREAT_CATEGORIES = [
  {
    id: 'inundaciones',
    title: 'Inundaciones Fluviales y Desbordes',
    icon: Waves,
    riskLevel: 'Alto',
    affectedRegions: 'Piura, Loreto, Ucayali, Tumbes, Lambayeque',
    desc: 'Crecientes estacionales y eventos extraordinarios por Fenómeno El Niño (ENOS) que sobrepasan la capacidad de cauce.',
    pointsMonitored: '46 puntos críticos delimitados por ANA',
    color: '#ef4444'
  },
  {
    id: 'huaicos',
    title: 'Huaicos y Flujos de Detritos',
    icon: Mountain,
    riskLevel: 'Crítico',
    affectedRegions: 'Lima (Chosica, Santa Eulalia), Huánuco, Áncash, Arequipa',
    desc: 'Activación violenta de quebradas secas tras precipitaciones torrenciales en laderas andinas desprotegidas.',
    pointsMonitored: '128 quebradas prioritarias con mallas dinámicas',
    color: '#f97316'
  },
  {
    id: 'sequias',
    title: 'Sequías Meteorológicas e Hidrológicas',
    icon: Flame,
    riskLevel: 'Severo',
    affectedRegions: 'Puno, Cusco, Arequipa, Tacna, Moquegua',
    desc: 'Déficit severo de lluvias en el sur andino que deprime el nivel de pastos, bofedales y embalses de regulación.',
    pointsMonitored: 'Monitoreo de Índice Estandarizado de Precipitación (SPI)',
    color: '#eab308'
  },
  {
    id: 'erosion',
    title: 'Erosión Fluvial y Fajas Marginales',
    icon: AlertTriangle,
    riskLevel: 'Medio',
    affectedRegions: 'San Martín, Junín, Selva Central, Piura',
    desc: 'Socavación de márgenes ribereñas y pérdida de tierras de cultivo por falta de fajas de amortiguamiento vegetal.',
    pointsMonitored: '38 cuencas con hitos georreferenciados instalados',
    color: '#10b981'
  }
];

export default function WaterThreatsModule({ alerts = REAL_TIME_ALERTS, alertsMeta, onRefreshAlerts }) {
  const [selectedThreat, setSelectedThreat] = useState(THREAT_CATEGORIES[0]);
  const [severityFilter, setSeverityFilter] = useState('all');
  const [showAllAlerts, setShowAllAlerts] = useState(false);

  const activeAlerts = alerts?.length ? alerts : REAL_TIME_ALERTS;
  const filteredAlerts = severityFilter === 'all'
    ? activeAlerts
    : activeAlerts.filter(a => a.severity === severityFilter);
  const visibleAlerts = showAllAlerts ? filteredAlerts : filteredAlerts.slice(0, 4);

  return (
    <div className="module-content-wrapper">
      <div className="module-intro-header">
        <div className="intro-badge">
          <ShieldAlert size={16} />
          <span>Gestión del Riesgo de Desastres • Copernicus GloFAS - SENAMHI - ANA</span>
        </div>
        <h2 className="module-title">Módulo de Amenazas, Peligros y Riesgos Hídricos</h2>
        <p className="module-subtitle">
          Sistema de alerta temprana con lecturas hidrológicas satelitales reales (caudal en m³/s y variación frente a la línea base de 30 días) y cartografía de eventos extremos.
        </p>
      </div>

      {/* Real-time Warning Cards */}
      <div className="threats-alerts-summary">
        <div className="summary-badge-row">
          <Radio size={16} className="radio-pulse" />
          <span>
            {alertsMeta?.source === 'live'
              ? `Alertas Hidrológicas Reales en Vivo (Copernicus GloFAS • ${alertsMeta.lastUpdated})`
              : 'Avisos de Alerta Hidrológica Vigentes (Base Referencial SENAMHI / ANA)'}
          </span>
          {onRefreshAlerts && (
            <button
              type="button"
              className="btn-live-sync threats-sync-btn"
              onClick={onRefreshAlerts}
              disabled={alertsMeta?.loading}
            >
              <RefreshCw size={13} className={alertsMeta?.loading ? 'spin-icon' : ''} />
              <span>{alertsMeta?.loading ? 'Actualizando...' : 'Actualizar en vivo'}</span>
            </button>
          )}
        </div>

        <div className="alerts-filter-pills">
          {[
            { id: 'all', label: `Prioritarias (${activeAlerts.length})` },
            { id: 'red', label: 'Nivel Rojo' },
            { id: 'orange', label: 'Nivel Naranja' },
            { id: 'yellow', label: 'Nivel Amarillo' },
            { id: 'green', label: 'Nivel Verde' }
          ].map(tab => (
            <button
              key={tab.id}
              type="button"
              className={`cat-pill-btn ${severityFilter === tab.id ? 'active' : ''}`}
              onClick={() => {
                setSeverityFilter(tab.id);
                setShowAllAlerts(false);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="alerts-horizontal-cards">
          {visibleAlerts.map(alert => (
            <div key={alert.id} className={`alert-box-card border-${alert.severity}`}>
              <div className="alert-card-top">
                <span className={`severity-tag tag-${alert.severity}`}>{alert.type}</span>
                <span className="alert-timestamp">{alert.date}</span>
              </div>
              <h4 className="alert-target-cuenca">{alert.cuenca}</h4>
              <p className="alert-body-desc">{alert.message}</p>
            </div>
          ))}
        </div>

        {filteredAlerts.length > 4 && (
          <div className="section-expand-footer">
            <button
              type="button"
              className="btn-expand-section"
              onClick={() => setShowAllAlerts(prev => !prev)}
            >
              {showAllAlerts ? 'Mostrar menos alertas (4)' : `Ver todas las alertas (${filteredAlerts.length})`}
            </button>
          </div>
        )}
      </div>

      {/* 4 Threat Categories Cards */}
      <div className="threats-matrix-grid">
        {THREAT_CATEGORIES.map(threat => {
          const Icon = threat.icon;
          const isSelected = selectedThreat.id === threat.id;

          return (
            <div 
              key={threat.id} 
              className={`threat-matrix-card ${isSelected ? 'active-threat' : ''}`}
              onClick={() => setSelectedThreat(threat)}
            >
              <div className="threat-matrix-top">
                <div className="threat-icon-box" style={{ backgroundColor: `${threat.color}20`, color: threat.color }}>
                  <Icon size={24} />
                </div>
                <span className={`risk-badge-pill pill-${threat.riskLevel.toLowerCase()}`}>
                  Riesgo {threat.riskLevel}
                </span>
              </div>

              <h3 className="threat-matrix-title">{threat.title}</h3>
              <p className="threat-matrix-desc">{threat.desc}</p>

              <div className="threat-matrix-footer">
                <span className="threat-footer-label">Regiones Críticas:</span>
                <span className="threat-footer-val">{threat.affectedRegions}</span>
              </div>

              <div className="threat-matrix-footer">
                <span className="threat-footer-label">Medidas de Monitoreo:</span>
                <span className="threat-footer-val highlight-val">{threat.pointsMonitored}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
