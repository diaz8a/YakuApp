import { useState } from 'react';
import { WATER_QUALITY_COMPARISON } from '../data/nanayData';
import { Droplet, AlertOctagon, CheckCircle2, TrendingUp, Info } from 'lucide-react';

export default function WaterMetricsSimulator() {
  const [selectedStation, setSelectedStation] = useState('altoNanay');

  const stationNames = {
    altoNanay: '1. Alto Nanay (Foco Minero de Dragas)',
    cuencaMedia: '2. Cuenca Media (Allpahuayo Mishana)',
    bocatoma: '3. Bocatoma Sedaloreto (Agua de Iquitos)',
    bellavista: '4. Puerto Bellavista Nanay (Desembocadura)'
  };

  return (
    <section id="parametros" className="section-container">
      <div className="section-header">
        <span className="section-tag">Estándares Ambientales (ECA-Agua Perú)</span>
        <h2 className="section-title">Semáforo de Calidad del Agua en el Nanay</h2>
        <p className="section-subtitle">
          Evaluación comparativa de contaminantes críticos frente a la norma nacional (D.S. N° 004-2017-MINAM, Categoría 1: Poblacional y Recreacional).
        </p>
      </div>

      {/* Station Selector Tabs */}
      <div className="station-tabs-container">
        {Object.entries(stationNames).map(([key, name]) => (
          <button
            key={key}
            className={`station-tab ${selectedStation === key ? 'active' : ''}`}
            onClick={() => setSelectedStation(key)}
          >
            <Droplet size={16} />
            <span>{name}</span>
          </button>
        ))}
      </div>

      {/* Metrics Cards Grid */}
      <div className="metrics-cards-grid">
        {WATER_QUALITY_COMPARISON.map((metric, idx) => {
          const val = parseFloat(metric[selectedStation]);
          const limit = parseFloat(metric.limitECA);
          const isDanger = metric.parameter.includes('Mercurio') 
            ? val > 0.001 
            : metric.parameter.includes('Turbidez')
            ? val > 5
            : metric.parameter.includes('Oxígeno')
            ? val < 5
            : false;

          return (
            <div key={idx} className={`metric-card ${isDanger ? 'border-danger' : 'border-normal'}`}>
              <div className="metric-card-top">
                <span className="metric-name">{metric.parameter}</span>
                <span className={`status-pill ${isDanger ? 'pill-danger' : 'pill-safe'}`}>
                  {isDanger ? <AlertOctagon size={13} /> : <CheckCircle2 size={13} />}
                  {isDanger ? 'Excede Límite Permisible' : 'Dentro del Parámetro'}
                </span>
              </div>

              <div className="metric-values-row">
                <div className="val-block">
                  <span className="val-caption">Valor Registrado:</span>
                  <span className={`val-number ${isDanger ? 'text-red' : 'text-teal'}`}>
                    {metric[selectedStation]} <small>{metric.unit}</small>
                  </span>
                </div>

                <div className="val-block">
                  <span className="val-caption">Límite ECA Nacional:</span>
                  <span className="val-limit">
                    {metric.limitECA} <small>{metric.unit}</small>
                  </span>
                </div>
              </div>

              {/* Visual Gauge Bar */}
              <div className="gauge-container">
                <div className="gauge-track">
                  <div 
                    className={`gauge-fill ${isDanger ? 'fill-red' : 'fill-teal'}`}
                    style={{ 
                      width: metric.parameter.includes('Mercurio')
                        ? `${Math.min(100, (val / 0.0084) * 100)}%`
                        : metric.parameter.includes('Turbidez')
                        ? `${Math.min(100, (val / 150) * 100)}%`
                        : '65%'
                    }}
                  ></div>
                </div>
              </div>

              <p className="metric-explanation">
                <Info size={14} className="info-icon" />
                {metric.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Scientific Alert Box */}
      <div className="science-alert-box">
        <div className="alert-box-icon">
          <AlertOctagon size={28} />
        </div>
        <div className="alert-box-text">
          <h4>¿Por qué el mercurio en el Nanay es una emergencia médica?</h4>
          <p>
            El mercurio elemental vertido por las dragas en el lecho del río se transforma por acción bacteriana anaeróbica en <strong>metilmercurio</strong>, una de las neurotoxinas más agresivas conocidas. No se evapora ni se degrada con hervir el agua: se acumula en el tejido graso de peces como el zúngaro y la doncella, pasando directamente a la sangre de mujeres gestantes y niños de Iquitos, provocando retraso cognitivo, daño renal y ceguera.
          </p>
        </div>
      </div>
    </section>
  );
}
