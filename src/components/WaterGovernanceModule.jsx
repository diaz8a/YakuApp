import { useState } from 'react';
import { ShieldCheck, Sprout, Landmark, FileText, CheckCircle2, TrendingUp, Users } from 'lucide-react';
import { GOVERNANCE_PROJECTS } from '../data/observatorioData';

export const MANAGEMENT_INSTRUMENTS = [
  {
    code: 'PNH-2030',
    title: 'Política y Estrategia Nacional de Recursos Hídricos',
    status: 'Vigente',
    objective: 'Garantizar la seguridad hídrica, conservación de ecosistemas y uso eficiente y equitativo del agua.'
  },
  {
    code: 'PGRHC',
    title: 'Planes de Gestión de Recursos Hídricos de Cuenca',
    status: '14 Cuencas con Plan Aprobado',
    objective: 'Instrumentos vinculantes que planifican la inversión pública y privada en infraestructura hidráulica a 20 años.'
  },
  {
    code: 'LEY 31989',
    title: 'Ley de Protección de Cabeceras de Cuenca',
    status: 'Implementación Activa',
    objective: 'Declara la intangibilidad de ecosistemas frágiles, pajonales y bofedales proveedores de agua en cuencas como el Nanay.'
  },
  {
    code: 'MERESE-H',
    title: 'Mecanismos de Retribución por Servicios Ecosistémicos Hídricos',
    status: '42 Acuerdos Implementados',
    objective: 'Financiamiento directo de las empresas de saneamiento (EPS) hacia comunidades altoandinas que conservan las cuencas altas.'
  }
];

export default function WaterGovernanceModule() {
  const [selectedFilter, setSelectedFilter] = useState('Todos');

  const categories = ['Todos', 'Infraestructura Verde (SbN)', 'Infraestructura Gris', 'Protección de Cabeceras', 'Saneamiento y Reúso'];

  const filteredProjects = selectedFilter === 'Todos'
    ? GOVERNANCE_PROJECTS
    : GOVERNANCE_PROJECTS.filter(p => p.category === selectedFilter);

  return (
    <div className="module-content-wrapper">
      <div className="module-intro-header">
        <div className="intro-badge">
          <ShieldCheck size={16} />
          <span>Gobernanza, Instrumentos y Cartera de Proyectos • ANA - MIDAGRI</span>
        </div>
        <h2 className="module-title">Módulo de Gestión Hídrica, Proyectos y Adaptación</h2>
        <p className="module-subtitle">
          Instrumentos normativos de cuenca y seguimiento de la inversión pública en infraestructura verde y gris para la seguridad hídrica nacional.
        </p>
      </div>

      {/* Management Instruments Grid */}
      <div className="instruments-section">
        <h3 className="sub-module-heading">Instrumentos de Planificación y Gestión Hídrica</h3>
        <div className="instruments-grid">
          {MANAGEMENT_INSTRUMENTS.map((inst, idx) => (
            <div key={idx} className="instrument-card">
              <div className="inst-header">
                <span className="inst-code">{inst.code}</span>
                <span className="inst-status-tag">{inst.status}</span>
              </div>
              <h4 className="inst-title">{inst.title}</h4>
              <p className="inst-objective">{inst.objective}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Projects Portfolio Section */}
      <div className="projects-section">
        <div className="projects-filter-bar">
          <div>
            <h3 className="sub-module-heading">Cartera de Inversiones en Infraestructura Hídrica</h3>
            <p className="projects-sub">Proyectos de infraestructura natural (amunas, siembra de agua) e ingeniería hidráulica</p>
          </div>

          <div className="projects-filter-buttons">
            {categories.map(cat => (
              <button
                key={cat}
                className={`btn-proj-filter ${selectedFilter === cat ? 'active' : ''}`}
                onClick={() => setSelectedFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map(proj => (
            <div key={proj.id} className="project-card">
              <div className="proj-card-top">
                <span className="proj-category-pill">{proj.category}</span>
                <span className="proj-investment">{proj.investment}</span>
              </div>

              <h4 className="proj-title">{proj.title}</h4>
              <span className="proj-location">{proj.location}</span>

              <div className="proj-progress-row">
                <div className="progress-labels-row">
                  <span>Avance Físico</span>
                  <strong>{proj.progress}%</strong>
                </div>
                <div className="proj-progress-track">
                  <div className="proj-progress-bar" style={{ width: `${proj.progress}%` }}></div>
                </div>
              </div>

              <div className="proj-impact-box">
                <strong>Impacto Hídrico:</strong>
                <p>{proj.impact}</p>
              </div>

              <div className="proj-footer">
                <Users size={14} />
                <span>{proj.beneficiarios} beneficiarios directos</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
