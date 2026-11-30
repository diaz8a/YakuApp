import { useState } from 'react';
import { PieChart, Droplet, Sprout, Building2, Zap, Layers, Info } from 'lucide-react';
import { WATER_BALANCE } from '../data/observatorioData';

export default function WaterDemandModule() {
  const { nacional, vertientes } = WATER_BALANCE;

  return (
    <div className="module-content-wrapper">
      <div className="module-intro-header">
        <div className="intro-badge">
          <PieChart size={16} />
          <span>Balance Hídrico y Asignación Sectorial • RADA</span>
        </div>
        <h2 className="module-title">Módulo de Demanda, Asignación y Uso del Agua</h2>
        <p className="module-subtitle">
          Distribución multisectorial del recurso hídrico a nivel nacional y análisis del estrés hídrico territorial entre vertientes.
        </p>
      </div>

      {/* Sectoral Demand Grid */}
      <div className="demand-overview-grid">
        {/* Left: Sectors Breakdown */}
        <div className="module-card-box">
          <div className="box-title-row">
            <div>
              <h3 className="box-title">Consumo de Agua por Sector Económico</h3>
              <p className="box-subtitle">Demanda total consuntiva nacional: {nacional.consumoTotal}</p>
            </div>
            <span className="box-badge-count">{nacional.porcentajeUtilizado} de la oferta</span>
          </div>

          <div className="sectors-bars-container">
            {nacional.sectores.map((sec, idx) => (
              <div key={idx} className="sector-bar-item">
                <div className="sector-info-row">
                  <div className="sector-label-group">
                    <span className="sector-color-dot" style={{ backgroundColor: sec.color }}></span>
                    <strong className="sector-name">{sec.name}</strong>
                  </div>
                  <div className="sector-values-group">
                    <span className="sector-percentage">{sec.percentage}%</span>
                    <span className="sector-vol">({sec.volume})</span>
                  </div>
                </div>

                <div className="sector-progress-track">
                  <div 
                    className="sector-progress-fill" 
                    style={{ width: `${sec.percentage}%`, backgroundColor: sec.color }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="sector-insights-callout">
            <Info size={18} className="info-icon" />
            <p>
              El <strong>sector agrícola</strong> representa más del 80% del consumo hídrico del país. La tecnificación del riego por goteo en valles de la costa es la estrategia de mayor impacto para optimizar la eficiencia hídrica nacional.
            </p>
          </div>
        </div>

        {/* Right: National Water Paradox (The 3 Slopes) */}
        <div className="module-card-box">
          <div className="box-title-row">
            <div>
              <h3 className="box-title">La Paradoja Hídrica del Perú: Balance por Vertientes</h3>
              <p className="box-subtitle">Disparidad geográfica entre la oferta de agua y la densidad poblacional</p>
            </div>
          </div>

          <div className="slopes-cards-list">
            {vertientes.map((vert, idx) => (
              <div key={idx} className="slope-card-item">
                <div className="slope-card-header">
                  <h4 className="slope-title">{vert.name}</h4>
                  <span className={`stress-badge ${vert.estresHidrico.includes('Crítico') ? 'stress-critical' : 'stress-low'}`}>
                    {vert.estresHidrico}
                  </span>
                </div>

                <div className="slope-metrics-grid">
                  <div className="slope-metric-box">
                    <span className="slope-metric-label">Disponibilidad Hídrica:</span>
                    <span className="slope-metric-number text-teal">{vert.disponibilidad}</span>
                  </div>

                  <div className="slope-metric-box">
                    <span className="slope-metric-label">Población Asentada:</span>
                    <span className="slope-metric-number">{vert.poblacion}</span>
                  </div>

                  <div className="slope-metric-box">
                    <span className="slope-metric-label">Demanda Consuntiva:</span>
                    <span className="slope-metric-number">{vert.demanda}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
