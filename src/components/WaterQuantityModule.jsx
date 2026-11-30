import { useState } from 'react';
import { Waves, Droplet, AlertTriangle, ArrowUpRight, ArrowDownRight, TrendingUp, Info } from 'lucide-react';

export const RIVER_DISCHARGES = [
  { id: 'r1', river: 'Río Amazonas', station: 'Tamshiyacu (Loreto)', discharge: 185000, historicalAvg: 192000, trend: 'down', status: 'normal', level: '114.2 m.s.n.m.' },
  { id: 'r2', river: 'Río Nanay', station: 'Bocatoma Sedaloreto (Loreto)', discharge: 620, historicalAvg: 580, trend: 'up', status: 'warning', level: '116.5 m.s.n.m.' },
  { id: 'r3', river: 'Río Rímac', station: 'Chosica (Lima)', discharge: 28.5, historicalAvg: 22.0, trend: 'up', status: 'normal', level: 'Estiaje regulado' },
  { id: 'r4', river: 'Río Santa', station: 'Condorcerro (Áncash/La Libertad)', discharge: 85.2, historicalAvg: 78.0, trend: 'up', status: 'normal', level: 'Normal' },
  { id: 'r5', river: 'Río Piura', station: 'Puente Sánchez Cerro (Piura)', discharge: 42.0, historicalAvg: 35.0, trend: 'up', status: 'normal', level: 'Estacional' },
  { id: 'r6', river: 'Río Huallaga', station: 'Tarapoto (San Martín)', discharge: 1280, historicalAvg: 1450, trend: 'down', status: 'normal', level: 'Creciente media' }
];

export const RESERVOIR_LEVELS = [
  { id: 'res1', name: 'Embalse Poechos', region: 'Piura', currentVol: 385.4, maxVol: 1000.0, percent: 38.5, status: 'warning', use: 'Riego Chira y Agua Poblacional' },
  { id: 'res2', name: 'Embalse Gallito Ciego', region: 'Cajamarca/La Libertad', currentVol: 320.1, maxVol: 400.4, percent: 79.9, status: 'good', use: 'Valle Jequetepeque' },
  { id: 'res3', name: 'Reservorio Tinajones', region: 'Lambayeque', currentVol: 195.8, maxVol: 320.0, percent: 61.2, status: 'good', use: 'Valle Chancay-Lambayeque' },
  { id: 'res4', name: 'Represa Aguada Blanca', region: 'Arequipa', currentVol: 28.4, maxVol: 43.0, percent: 66.0, status: 'good', use: 'Ciudad de Arequipa' },
  { id: 'res5', name: 'Represa Condoroma', region: 'Arequipa', currentVol: 185.0, maxVol: 285.0, percent: 64.9, status: 'good', use: 'Proyecto Majes-Siguas' },
  { id: 'res6', name: 'Embalse Yuracmayo', region: 'Lima', currentVol: 38.0, maxVol: 48.0, percent: 79.2, status: 'good', use: 'Regulación Río Rímac Sedapal' }
];

export default function WaterQuantityModule() {
  const [selectedRiver, setSelectedRiver] = useState(RIVER_DISCHARGES[1]); // Default Río Nanay

  // 12-month historical series for the selected river
  const monthlySeries = [
    { month: 'Ene', val: 540 },
    { month: 'Feb', val: 680 },
    { month: 'Mar', val: 820 },
    { month: 'Abr', val: 950 },
    { month: 'May', val: 890 },
    { month: 'Jun', val: 720 },
    { month: 'Jul', val: 510 },
    { month: 'Ago', val: 420 },
    { month: 'Set', val: 380 },
    { month: 'Oct', val: 450 },
    { month: 'Nov', val: 620 },
    { month: 'Dic', val: 590 }
  ];

  const maxVal = Math.max(...monthlySeries.map(m => m.val));

  return (
    <div className="module-content-wrapper">
      <div className="module-intro-header">
        <div className="intro-badge">
          <Waves size={16} />
          <span>Hidrometría y Regulación Nacional</span>
        </div>
        <h2 className="module-title">Módulo de Cantidad de Agua y Monitoreo de Caudales</h2>
        <p className="module-subtitle">
          Vigilancia en tiempo real de los aforos fluviales, cotas de embalses estratégicos y series temporales para el control de estiajes e inundaciones.
        </p>
      </div>

      {/* Grid: Rivers & Reservoirs */}
      <div className="quantity-split-grid">
        {/* Left: Rivers Real-time Discharges */}
        <div className="module-card-box">
          <div className="box-title-row">
            <h3 className="box-title">Caudales Fluviales en Tiempo Real (m³/s)</h3>
            <span className="box-badge-count">{RIVER_DISCHARGES.length} estaciones principales</span>
          </div>

          <div className="table-responsive-container">
            <table className="institutional-data-table">
              <thead>
                <tr>
                  <th>Río / Estación</th>
                  <th>Caudal Actual</th>
                  <th>Promedio Histórico</th>
                  <th>Tendencia</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {RIVER_DISCHARGES.map(r => (
                  <tr 
                    key={r.id} 
                    className={selectedRiver.id === r.id ? 'row-selected' : ''}
                    onClick={() => setSelectedRiver(r)}
                  >
                    <td>
                      <strong>{r.river}</strong>
                      <span className="cell-sub">{r.station}</span>
                    </td>
                    <td>
                      <span className="cell-highlight">{r.discharge.toLocaleString()} m³/s</span>
                    </td>
                    <td>{r.historicalAvg.toLocaleString()} m³/s</td>
                    <td>
                      <span className={`trend-inline ${r.trend}`}>
                        {r.trend === 'up' ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
                        {r.trend === 'up' ? 'Creciente' : 'Estiaje'}
                      </span>
                    </td>
                    <td>
                      <span className={`status-pill pill-${r.status}`}>
                        {r.status === 'good' ? 'Normal' : r.status === 'warning' ? 'Alerta' : 'Crítico'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Selected River Historical Hydrograph */}
        <div className="module-card-box">
          <div className="box-title-row">
            <div>
              <h3 className="box-title">Hidrograma Anual: {selectedRiver.river}</h3>
              <p className="box-subtitle">{selectedRiver.station} • Variación estacional mensual (m³/s)</p>
            </div>
            <span className="hydrograph-current-val">{selectedRiver.discharge} m³/s actual</span>
          </div>

          {/* Interactive SVG Timeseries Hydrograph */}
          <div className="hydrograph-chart-wrapper">
            <svg className="hydrograph-svg" viewBox="0 0 500 220" preserveAspectRatio="none">
              <defs>
                <linearGradient id="hydroGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="40" y1="30" x2="480" y2="30" stroke="var(--border-subtle)" strokeDasharray="3 3" />
              <line x1="40" y1="90" x2="480" y2="90" stroke="var(--border-subtle)" strokeDasharray="3 3" />
              <line x1="40" y1="150" x2="480" y2="150" stroke="var(--border-subtle)" strokeDasharray="3 3" />

              {/* Filled Area */}
              <polygon
                fill="url(#hydroGradient)"
                points={`40,180 ${monthlySeries.map((m, i) => `${40 + (i / 11) * 440},${180 - (m.val / maxVal) * 150}`).join(' ')} 480,180`}
              />

              {/* Line Curve */}
              <polyline
                fill="none"
                stroke="#06b6d4"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={monthlySeries.map((m, i) => `${40 + (i / 11) * 440},${180 - (m.val / maxVal) * 150}`).join(' ')}
              />

              {/* Month Dots */}
              {monthlySeries.map((m, i) => {
                const cx = 40 + (i / 11) * 440;
                const cy = 180 - (m.val / maxVal) * 150;
                return (
                  <g key={i}>
                    <circle cx={cx} cy={cy} r="4.5" fill="#38bdf8" stroke="var(--bg-surface)" strokeWidth="2" />
                    <text x={cx} y="205" fontSize="11" fill="var(--text-muted)" textAnchor="middle">{m.month}</text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="hydrograph-insights">
            <Info size={16} className="info-icon" />
            <p>
              El periodo de avenidas máximas ocurre típicamente entre marzo y mayo, mientras que el estiaje pronunciado se registra entre agosto y octubre.
            </p>
          </div>
        </div>
      </div>

      {/* Reservoir Storage Capacities (MMC) */}
      <div className="module-card-box full-width-box">
        <div className="box-title-row">
          <div>
            <h3 className="box-title">Niveles de Almacenamiento en Embalses Mayores</h3>
            <p className="box-subtitle">Capacidad útil de reserva de agua para valles agropecuarios y agua potable</p>
          </div>
          <span className="box-badge-count">{RESERVOIR_LEVELS.length} embalses monitoreados</span>
        </div>

        <div className="reservoirs-grid">
          {RESERVOIR_LEVELS.map(res => (
            <div key={res.id} className="reservoir-card">
              <div className="res-top-meta">
                <span className="res-name">{res.name}</span>
                <span className="res-region">{res.region}</span>
              </div>

              <div className="res-percent-row">
                <span className="res-percent">{res.percent}%</span>
                <span className="res-vols">{res.currentVol} / {res.maxVol} MMC</span>
              </div>

              <div className="res-meter-track">
                <div 
                  className={`res-meter-fill ${res.percent < 40 ? 'fill-warning' : 'fill-good'}`}
                  style={{ width: `${res.percent}%` }}
                ></div>
              </div>

              <span className="res-use-label">Destino: {res.use}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
