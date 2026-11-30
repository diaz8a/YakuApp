import { useState } from 'react';
import { X, FileText, Download, Printer, Check, Database, Layers } from 'lucide-react';
import { INSTITUTIONAL_INFO } from '../data/observatorioData';

export default function ReportModal({ isOpen, onClose }) {
  const [reportFormat, setReportFormat] = useState('pdf');
  const [includeLayers, setIncludeLayers] = useState(true);
  const [includeKpis, setIncludeKpis] = useState(true);
  const [generating, setGenerating] = useState(false);

  if (!isOpen) return null;

  const handleExecuteExport = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      window.print();
      onClose();
    }, 800);
  };

  return (
    <div className="report-modal-backdrop" onClick={onClose}>
      <div className="report-modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-row">
          <div className="modal-title-group">
            <FileText size={20} className="modal-icon-header" />
            <h3 className="modal-title-text">Generar Reporte Institucional OHI</h3>
          </div>
          <button className="btn-modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-dialog-body">
          <p className="modal-subtext">
            Configura los parámetros para la exportación de datos y la emisión del informe situacional de recursos hídricos.
          </p>

          <div className="form-group-field">
            <label className="form-field-label">Formato de Exportación:</label>
            <div className="format-options-grid">
              <label className={`format-radio-card ${reportFormat === 'pdf' ? 'active' : ''}`}>
                <input 
                  type="radio" 
                  name="format" 
                  value="pdf" 
                  checked={reportFormat === 'pdf'} 
                  onChange={() => setReportFormat('pdf')} 
                  className="hidden-radio"
                />
                <strong>Documento Oficial PDF</strong>
                <span>Formato ejecutivo para impresión y archivo</span>
              </label>

              <label className={`format-radio-card ${reportFormat === 'csv' ? 'active' : ''}`}>
                <input 
                  type="radio" 
                  name="format" 
                  value="csv" 
                  checked={reportFormat === 'csv'} 
                  onChange={() => setReportFormat('csv')} 
                  className="hidden-radio"
                />
                <strong>Dataset Tabular CSV</strong>
                <span>Para análisis en Excel, R y Python</span>
              </label>
            </div>
          </div>

          <div className="form-group-field">
            <label className="form-field-label">Secciones a Incluir en el Documento:</label>
            <div className="checkboxes-stack">
              <label className="custom-check-row">
                <input 
                  type="checkbox" 
                  checked={includeKpis} 
                  onChange={(e) => setIncludeKpis(e.target.checked)} 
                />
                <span>Indicadores clave nacionales (13 KPIs consolidados)</span>
              </label>

              <label className="custom-check-row">
                <input 
                  type="checkbox" 
                  checked={includeLayers} 
                  onChange={(e) => setIncludeLayers(e.target.checked)} 
                />
                <span>Inventario geoespacial de cuencas, presas y estaciones</span>
              </label>
            </div>
          </div>
        </div>

        <div className="modal-dialog-footer">
          <button className="btn-modal-cancel" onClick={onClose}>
            Cancelar
          </button>

          <button 
            className="btn-modal-confirm"
            onClick={handleExecuteExport}
            disabled={generating}
          >
            {generating ? (
              <span>Generando reporte...</span>
            ) : (
              <>
                <Printer size={16} />
                <span>Emitir Reporte e Imprimir</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
