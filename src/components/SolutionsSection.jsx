import { useState } from 'react';
import { REDUCTION_PILLARS, ECO_COMMITMENTS, EMERGENCY_CONTACTS } from '../data/nanayData';
import { 
  Users, Cpu, ShieldCheck, Droplets, CheckSquare, Award, 
  PhoneCall, AlertTriangle, ArrowRight, Share2, Sparkles 
} from 'lucide-react';

export default function SolutionsSection() {
  const [selectedCommitments, setSelectedCommitments] = useState(['c1', 'c2']);
  const [copiedPhone, setCopiedPhone] = useState(null);

  // Pillar icon mapping
  const getIcon = (iconName) => {
    switch(iconName) {
      case 'Users': return <Users size={22} />;
      case 'Cpu': return <Cpu size={22} />;
      case 'ShieldCheck': return <ShieldCheck size={22} />;
      case 'Droplets': return <Droplets size={22} />;
      default: return <Sparkles size={22} />;
    }
  };

  // Toggle commitment
  const toggleCommitment = (id) => {
    if (selectedCommitments.includes(id)) {
      setSelectedCommitments(selectedCommitments.filter(c => c !== id));
    } else {
      setSelectedCommitments([...selectedCommitments, id]);
    }
  };

  // Calculate points
  const totalPoints = ECO_COMMITMENTS
    .filter(c => selectedCommitments.includes(c.id))
    .reduce((sum, c) => sum + c.points, 0);

  const getRank = (pts) => {
    if (pts >= 90) return { title: 'Líder Protector de las Aguas Negras', badge: 'Oro', color: '#10b981' };
    if (pts >= 60) return { title: 'Guardián del Río Nanay', badge: 'Plata', color: '#06b6d4' };
    if (pts >= 30) return { title: 'Defensor Activo de Loreto', badge: 'Bronce', color: '#f59e0b' };
    return { title: 'Observador Fluvial', badge: 'Inicial', color: '#94a3b8' };
  };

  const rank = getRank(totalPoints);

  const copyToClipboard = (phone, entity) => {
    navigator.clipboard.writeText(phone);
    setCopiedPhone(entity);
    setTimeout(() => setCopiedPhone(null), 2500);
  };

  return (
    <section id="soluciones" className="section-container">
      <div className="section-header">
        <span className="section-tag">Plan de Acción y Mitigación</span>
        <h2 className="section-title">¿Cómo Reducir y Detener la Contaminación del Nanay?</h2>
        <p className="section-subtitle">
          La salvación del río Nanay requiere una respuesta integral en 4 frentes: desde el control legal y militar de dragas en cabecera de cuenca, hasta innovaciones tecnológicas de biorremediación y cambios en nuestros hábitos diarios en Iquitos.
        </p>
      </div>

      {/* 4 Pillars Grid */}
      <div className="pillars-grid">
        {REDUCTION_PILLARS.map((pillar) => (
          <div key={pillar.id} className="pillar-card">
            <div className="pillar-top" style={{ borderBottomColor: pillar.color }}>
              <div className="pillar-icon-box" style={{ background: `${pillar.color}20`, color: pillar.color }}>
                {getIcon(pillar.icon)}
              </div>
              <h3 className="pillar-title">{pillar.title}</h3>
            </div>

            <div className="pillar-actions-list">
              {pillar.actions.map((act, i) => (
                <div key={i} className="action-item">
                  <h4 className="action-title">
                    <span className="action-bullet" style={{ background: pillar.color }}></span>
                    {act.title}
                  </h4>
                  <p className="action-detail">{act.detail}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Commitment Calculator */}
      <div id="compromiso" className="commitment-widget">
        <div className="widget-header">
          <div className="widget-title-group">
            <div className="widget-badge">
              <CheckSquare size={16} />
              <span>Calculadora Interactiva de Compromiso</span>
            </div>
            <h3 className="widget-title">¿Cuál es tu aporte para salvar el Río Nanay?</h3>
            <p className="widget-subtitle">
              Selecciona las acciones ecológicas y cívicas que te comprometes a cumplir para preservar el agua de Loreto:
            </p>
          </div>

          {/* Live Score Display */}
          <div className="score-badge-card" style={{ borderColor: rank.color }}>
            <Award size={32} style={{ color: rank.color }} />
            <div className="score-details">
              <span className="score-num" style={{ color: rank.color }}>{totalPoints} / 100 pts</span>
              <span className="score-rank-title">{rank.title}</span>
            </div>
          </div>
        </div>

        {/* Checkbox Options */}
        <div className="commitments-list">
          {ECO_COMMITMENTS.map((comm) => {
            const isChecked = selectedCommitments.includes(comm.id);
            return (
              <label 
                key={comm.id} 
                className={`commitment-option ${isChecked ? 'selected' : ''}`}
                onClick={() => toggleCommitment(comm.id)}
              >
                <input 
                  type="checkbox" 
                  checked={isChecked} 
                  onChange={() => {}} 
                  className="checkbox-hidden"
                />
                <div className={`custom-checkbox ${isChecked ? 'checked' : ''}`}>
                  {isChecked && '✓'}
                </div>
                <span className="commitment-label">{comm.label}</span>
                <span className="commitment-pts">+{comm.points} pts</span>
              </label>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div className="progress-section">
          <div className="progress-labels">
            <span>Nivel de Compromiso Ambiental</span>
            <span>{totalPoints}% Completado</span>
          </div>
          <div className="progress-track">
            <div 
              className="progress-bar-fill" 
              style={{ width: `${totalPoints}%`, background: rank.color }}
            ></div>
          </div>
        </div>
      </div>

      {/* Emergency & FEMA Reporting Directory */}
      <div id="denuncia" className="emergency-directory">
        <div className="directory-header">
          <div className="directory-icon-wrapper">
            <AlertTriangle size={24} />
          </div>
          <div>
            <h3 className="directory-title">Directorio de Denuncia Inmediata contra la Minería Ilegal</h3>
            <p className="directory-subtitle">
              Si avistas dragas fluviales, transporte clandestino de bidones de diésel o derrames de hidrocarburos en el río Nanay, utiliza los canales oficiales:
            </p>
          </div>
        </div>

        <div className="contacts-grid">
          {EMERGENCY_CONTACTS.map((item, idx) => (
            <div key={idx} className="contact-card">
              <div className="contact-card-top">
                <span className="contact-entity">{item.entity}</span>
                <span className="contact-badge">{item.badge}</span>
              </div>
              <p className="contact-desc">{item.desc}</p>
              
              <div className="contact-phone-row">
                <div className="phone-display">
                  <PhoneCall size={16} />
                  <span>{item.phone}</span>
                </div>
                <button 
                  className="btn-copy"
                  onClick={() => copyToClipboard(item.phone, item.entity)}
                >
                  {copiedPhone === item.entity ? '¡Copiado!' : 'Copiar'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
