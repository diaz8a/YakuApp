import { useState } from 'react';
import { TestTube2, AlertOctagon, CheckCircle2, AlertTriangle, ShieldAlert, Sparkles, Filter } from 'lucide-react';

export const QUALITY_STATIONS = [
  {
    id: 's-nanay',
    name: 'Río Nanay (Alto Nanay - Pucaurco)',
    cuenca: 'Nanay (Loreto)',
    icaPe: 41.5,
    icaStatus: 'Malo / Crítico',
    ph: 4.8,
    od: 3.9,
    turbidity: 145.0,
    mercury: '0.0084 mg/L (8x ECA)',
    lead: '0.004 mg/L',
    cumpleEca: false,
    focoContaminacion: 'Minería aluvial ilegal con dragas de succión y mercurio',
    accionRequerida: 'Interdicción naval inmediata y veda de consumo de peces carnívoros'
  },
  {
    id: 's-coata',
    name: 'Río Coata (Desembocadura Titicaca)',
    cuenca: 'Titicaca (Puno)',
    icaPe: 48.2,
    icaStatus: 'Poco Adecuado',
    ph: 6.9,
    od: 4.2,
    turbidity: 45.0,
    mercury: '< 0.0005 mg/L',
    lead: '0.012 mg/L',
    cumpleEca: false,
    focoContaminacion: 'Descarga directa de aguas servidas no tratadas de Juliaca',
    accionRequerida: 'Construcción y puesta en marcha de PTAR Coata / Juliaca'
  },
  {
    id: 's-rimac',
    name: 'Río Rímac (Bocatoma La Atarjea)',
    cuenca: 'Rímac (Lima)',
    icaPe: 68.4,
    icaStatus: 'Aceptable con Tratamiento',
    ph: 7.2,
    od: 6.8,
    turbidity: 18.0,
    mercury: '< 0.0005 mg/L',
    lead: '0.008 mg/L',
    cumpleEca: true,
    focoContaminacion: 'Pasivos mineros en cuenca alta y vertimientos urbanos',
    accionRequerida: 'Monitoreo electroquímico continuo Sedapal y remediación de relaves'
  },
  {
    id: 's-santa',
    name: 'Río Santa (Chuquicara)',
    cuenca: 'Santa (Áncash)',
    icaPe: 62.1,
    icaStatus: 'Regular / Moderado',
    ph: 6.4,
    od: 7.1,
    turbidity: 24.0,
    mercury: '< 0.0005 mg/L',
    lead: '0.009 mg/L',
    cumpleEca: true,
    focoContaminacion: 'Drenaje ácido de roca y minería artesanal cuenca media',
    accionRequerida: 'Plantas de neutralización y control de acidez'
  },
  {
    id: 's-chira',
    name: 'Río Chira (Sullana)',
    cuenca: 'Chira-Piura (Piura)',
    icaPe: 74.5,
    icaStatus: 'Bueno',
    ph: 7.6,
    od: 6.5,
    turbidity: 12.0,
    mercury: '< 0.0005 mg/L',
    lead: '< 0.002 mg/L',
    cumpleEca: true,
    focoContaminacion: 'Retornos de riego agrícola con fertilizantes',
    accionRequerida: 'Fajas de amortiguamiento biológico y buenas prácticas agrícolas'
  }
];

export default function WaterQualityModule() {
  const [selectedStation, setSelectedStation] = useState(QUALITY_STATIONS[0]);

  return (
    <div className="module-content-wrapper">
      <div className="module-intro-header">
        <div className="intro-badge">
          <TestTube2 size={16} />
          <span>Vigilancia Sanitaria y Ambiental • D.S. N° 004-2017-MINAM</span>
        </div>
        <h2 className="module-title">Módulo de Calidad de Agua e Índice ICA-PE</h2>
        <p className="module-subtitle">
          Diagnóstico de parámetros físico-químicos, metales pesados y evaluación del cumplimiento de los Estándares de Calidad Ambiental (ECA-Agua, Categoría 1).
        </p>
      </div>

      {/* Grid: Station Selector and Diagnostic Card */}
      <div className="quality-stations-grid">
        {/* Left List */}
        <div className="module-card-box">
          <div className="box-title-row">
            <h3 className="box-title">Estaciones de Monitoreo de Calidad</h3>
            <span className="box-badge-count">{QUALITY_STATIONS.length} cuencas clave</span>
          </div>

          <div className="quality-station-items">
            {QUALITY_STATIONS.map(st => {
              const isSelected = selectedStation.id === st.id;
              const isGood = st.icaPe >= 65;
              const isDanger = st.icaPe < 50;

              return (
                <div 
                  key={st.id} 
                  className={`quality-item-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedStation(st)}
                >
                  <div className="quality-item-header">
                    <div>
                      <h4 className="quality-st-name">{st.name}</h4>
                      <span className="quality-st-cuenca">{st.cuenca}</span>
                    </div>
                    <div className={`ica-badge ${isDanger ? 'ica-danger' : isGood ? 'ica-good' : 'ica-warning'}`}>
                      <span className="ica-score">ICA {st.icaPe}</span>
                    </div>
                  </div>

                  <div className="quality-item-status-bar">
                    <span className={`compliance-tag ${st.cumpleEca ? 'tag-pass' : 'tag-fail'}`}>
                      {st.cumpleEca ? <CheckCircle2 size={13} /> : <AlertOctagon size={13} />}
                      {st.cumpleEca ? 'Cumple ECA-Agua' : 'Excede Límites Permitidos'}
                    </span>
                    <span className="quality-status-text">{st.icaStatus}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Inspector & Chemical Parameters */}
        <div className="module-card-box">
          <div className="box-title-row">
            <div>
              <h3 className="box-title">Ficha de Calidad: {selectedStation.name}</h3>
              <p className="box-subtitle">Resultados del último monitoreo analítico acreditado INACAL</p>
            </div>
            <span className={`quality-verdict-badge ${selectedStation.cumpleEca ? 'verdict-pass' : 'verdict-fail'}`}>
              {selectedStation.cumpleEca ? 'Agua Apta para Potabilización' : 'Alerta de Riesgo Sanitario'}
            </span>
          </div>

          {/* Chemical Parameters Table */}
          <div className="params-comparison-grid">
            <div className="param-gauge-card">
              <span className="param-gauge-title">pH (Acidez / Alcalinidad)</span>
              <span className="param-gauge-val">{selectedStation.ph}</span>
              <span className="param-gauge-standard">Rango ECA: 6.5 - 8.5</span>
            </div>

            <div className="param-gauge-card">
              <span className="param-gauge-title">Oxígeno Disuelto (OD)</span>
              <span className="param-gauge-val">{selectedStation.od} mg/L</span>
              <span className="param-gauge-standard">Mínimo ECA: &gt; 5.0 mg/L</span>
            </div>

            <div className="param-gauge-card">
              <span className="param-gauge-title">Turbidez</span>
              <span className="param-gauge-val">{selectedStation.turbidity} NTU</span>
              <span className="param-gauge-standard">Límite ECA: 5.0 NTU</span>
            </div>

            <div className="param-gauge-card highlight-danger">
              <span className="param-gauge-title">Mercurio Total (Hg)</span>
              <span className="param-gauge-val text-red">{selectedStation.mercury}</span>
              <span className="param-gauge-standard">Límite ECA: 0.001 mg/L</span>
            </div>
          </div>

          <div className="diagnostic-analysis-box">
            <div className="diag-row">
              <strong className="diag-label">Foco Principal de Contaminación:</strong>
              <p className="diag-text">{selectedStation.focoContaminacion}</p>
            </div>

            <div className="diag-row">
              <strong className="diag-label">Acción de Mitigación Requerida:</strong>
              <p className="diag-text alert-text">{selectedStation.accionRequerida}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
