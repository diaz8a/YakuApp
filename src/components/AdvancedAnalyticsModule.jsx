import { useState } from 'react';
import { 
  FileSpreadsheet, Download, Printer, Filter, 
  BarChart3, Calendar, Layers, Check, Database 
} from 'lucide-react';
import { NATIONAL_KPIS, GIS_MAP_POINTS } from '../data/observatorioData';

export default function AdvancedAnalyticsModule() {
  const [selectedSlope, setSelectedSlope] = useState('all');
  const [selectedYear, setSelectedYear] = useState('2026');
  const [selectedVariable, setSelectedVariable] = useState('caudales');
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [showFullMatrix, setShowFullMatrix] = useState(false);

  const visibleMatrixPoints = showFullMatrix ? GIS_MAP_POINTS : GIS_MAP_POINTS.slice(0, 6);

  // Generate and download genuine CSV file
  const handleExportCSV = () => {
    const headers = ['ID', 'Nombre', 'Capa', 'Cuenca', 'Región', 'Latitud', 'Longitud', 'Detalles'];
    const rows = GIS_MAP_POINTS.map(pt => [
      pt.id,
      `"${pt.name}"`,
      pt.layer,
      `"${pt.cuenca}"`,
      `"${pt.region}"`,
      pt.coordinates[0],
      pt.coordinates[1],
      `"${Object.entries(pt.details).map(([k, v]) => `${k}: ${v}`).join('; ')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `OHI_PERU_RECURSOS_HIDRICOS_${selectedYear}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="module-content-wrapper">
      <div className="module-intro-header no-print">
        <div className="intro-badge">
          <BarChart3 size={16} />
          <span>Analítica Predictiva y Reportabilidad Oficial</span>
        </div>
        <h2 className="module-title">Módulo de Análisis Avanzado y Exportación</h2>
        <p className="module-subtitle">
          Herramienta de cruce multidimensional de variables hidrológicas, comparaciones interanuales y generación de reportes ejecutivos para la toma de decisiones.
        </p>
      </div>

      {/* Multidimensional Filter Toolbar */}
      <div className="analytics-filter-toolbar no-print">
        <div className="filter-item-field">
          <label className="field-label">
            <Layers size={14} /> Vertiente Hidrográfica:
          </label>
          <select 
            value={selectedSlope} 
            onChange={(e) => setSelectedSlope(e.target.value)}
            className="analytics-select"
          >
            <option value="all">Todas las Vertientes (Nacional)</option>
            <option value="atlantico">Vertiente del Atlántico (Amazonas)</option>
            <option value="pacifico">Vertiente del Pacífico (Costa)</option>
            <option value="titicaca">Vertiente del Titicaca (Altiplano)</option>
          </select>
        </div>

        <div className="filter-item-field">
          <label className="field-label">
            <Calendar size={14} /> Periodo Hidrológico:
          </label>
          <select 
            value={selectedYear} 
            onChange={(e) => setSelectedYear(e.target.value)}
            className="analytics-select"
          >
            <option value="2026">Año 2026 (Actual • Tiempo Real)</option>
            <option value="2025">Año 2025 (Cierre Consolidado)</option>
            <option value="2024">Año 2024 (Año Niño FEN)</option>
            <option value="quinquenio">Promedio Quinquenal 2021-2025</option>
          </select>
        </div>

        <div className="filter-item-field">
          <label className="field-label">
            <Database size={14} /> Variable Principal:
          </label>
          <select 
            value={selectedVariable} 
            onChange={(e) => setSelectedVariable(e.target.value)}
            className="analytics-select"
          >
            <option value="caudales">Disponibilidad y Caudales Fluviales</option>
            <option value="calidad">Índice de Calidad ICA-PE</option>
            <option value="embalses">Almacenamiento en Embalses</option>
            <option value="demandas">Asignación por Derechos RADA</option>
          </select>
        </div>

        {/* Action Buttons */}
        <div className="analytics-actions-group">
          <button className="btn-export-csv" onClick={handleExportCSV}>
            <Download size={16} />
            <span>{downloadSuccess ? '¡CSV Descargado!' : 'Exportar CSV'}</span>
          </button>

          <button className="btn-print-report" onClick={handlePrintReport}>
            <Printer size={16} />
            <span>Imprimir / PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Executive Report Container */}
      <div className="executive-report-document">
        <div className="report-doc-header">
          <div className="report-doc-meta">
            <span className="doc-type">REPORTE TÉCNICO OFICIAL</span>
            <h3 className="doc-title">Estado Situacional de los Recursos Hídricos del Perú</h3>
            <span className="doc-date">Periodo Evaluado: {selectedYear} • Vertiente: {selectedSlope.toUpperCase()}</span>
          </div>
          <div className="doc-seal-box">
            <span className="seal-text">SISTEMA NACIONAL DE INFORMACIÓN DE RECURSOS HÍDRICOS</span>
          </div>
        </div>

        {/* KPI Mini-Cards in Report */}
        <div className="report-kpi-summary-grid">
          {NATIONAL_KPIS.slice(0, 4).map(k => (
            <div key={k.id} className="doc-kpi-box">
              <span className="doc-kpi-label">{k.label}</span>
              <span className="doc-kpi-val">{k.value} <small>{k.unit}</small></span>
              <span className="doc-kpi-status">{k.trend}</span>
            </div>
          ))}
        </div>

        {/* Tabular Analysis Data */}
        <div className="report-table-wrapper">
          <h4 className="table-caption">Matriz de Monitoreo Territorial de Cuencas y Puntos Clave</h4>
          <table className="doc-table">
            <thead>
              <tr>
                <th>Punto de Control</th>
                <th>Capa GIS</th>
                <th>Cuenca</th>
                <th>Región</th>
                <th>Parámetro Principal</th>
                <th>Estado Operativo</th>
              </tr>
            </thead>
            <tbody>
              {visibleMatrixPoints.map((pt, i) => (
                <tr key={pt.id || i}>
                  <td><strong>{pt.name}</strong></td>
                  <td>{pt.layer}</td>
                  <td>{pt.cuenca}</td>
                  <td>{pt.region}</td>
                  <td>{Object.values(pt.details)[0]}</td>
                  <td>
                    <span className="doc-status-badge">Conforme / Vigilancia</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {GIS_MAP_POINTS.length > 6 && (
            <div className="section-expand-footer no-print">
              <button
                type="button"
                className="btn-expand-section"
                onClick={() => setShowFullMatrix(prev => !prev)}
              >
                {showFullMatrix
                  ? 'Contraer tabla (mostrar 6 filas)'
                  : `Ver matriz completa (${GIS_MAP_POINTS.length} puntos)`}
              </button>
            </div>
          )}
        </div>

        <div className="report-doc-footer">
          <p>
            Generado automáticamente por el <strong>Observatorio Hídrico Inteligente (OHI-PERÚ)</strong>. Este documento contiene información técnica consolidada con fines de planificación y fiscalización ambiental.
          </p>
          <div className="report-girls-greeting-row">
            <div className="report-girl-card">
              <img
                src="/chica_saludando_1.jpg"
                alt="Chica saludando junto al río amazónico"
                className="report-girl-img"
                loading="lazy"
              />
            </div>
            <div className="report-girl-card">
              <img
                src="/chica_saludando_2.jpg"
                alt="Chica saludando cordialmente junto al río amazónico"
                className="report-girl-img"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
