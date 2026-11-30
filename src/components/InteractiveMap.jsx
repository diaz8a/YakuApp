import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { AFFECTED_ZONES, RIVER_COORDINATES } from '../data/nanayData';
import { MapPin, AlertTriangle, ShieldCheck, Droplets, Info, Navigation, Filter } from 'lucide-react';

export default function InteractiveMap() {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const [selectedZone, setSelectedZone] = useState(AFFECTED_ZONES[0]);
  const [filterLevel, setFilterLevel] = useState('all');

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    // Centered around the Nanay river basin in Loreto
    const map = L.map(mapContainerRef.current, {
      center: [-3.75, -73.45],
      zoom: 9,
      minZoom: 7,
      maxZoom: 16,
      scrollWheelZoom: true
    });

    mapInstanceRef.current = map;

    // High quality satellite/dark-friendly basemap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | Monitoreo Río Nanay'
    }).addTo(map);

    // Draw Rio Nanay river course line
    const riverLine = L.polyline(RIVER_COORDINATES, {
      color: '#06b6d4',
      weight: 5,
      opacity: 0.85,
      dashArray: '8, 8',
      lineCap: 'round'
    }).addTo(map);

    riverLine.bindTooltip('Cauce Principal del Río Nanay (Aguas Negras)', {
      sticky: true,
      className: 'river-tooltip'
    });

    // Cleanup on unmount
    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Markers based on filter
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    const visibleZones = filterLevel === 'all'
      ? AFFECTED_ZONES
      : AFFECTED_ZONES.filter(z => z.level === filterLevel);

    visibleZones.forEach(zone => {
      // Create custom HTML element marker
      const pinClass = zone.level === 'critical' ? 'critical' : zone.level === 'high' ? 'high' : 'warning';
      const iconHtml = `<div class="custom-map-pin ${pinClass}" style="width: 32px; height: 32px;">
        <span style="font-size: 13px;">${zone.level === 'critical' ? '⚠️' : zone.level === 'high' ? '⚡' : '💧'}</span>
      </div>`;

      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'leaflet-custom-div-icon',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -18]
      });

      const marker = L.marker(zone.coordinates, { icon: customIcon }).addTo(map);

      // Popup Content
      const popupHtml = `
        <div style="min-width: 200px;">
          <h4 style="margin: 0 0 6px 0; font-size: 14px; font-weight: 700; color: #38bdf8;">${zone.name}</h4>
          <p style="margin: 0 0 6px 0; font-size: 12px; color: #cbd5e1;"><strong>Fuente:</strong> ${zone.source}</p>
          <div style="display: inline-block; padding: 2px 8px; border-radius: 9999px; font-size: 11px; font-weight: 600; background: ${zone.level === 'critical' ? '#ef4444' : zone.level === 'high' ? '#f97316' : '#eab308'}; color: white;">
            ${zone.levelLabel}
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml);

      marker.on('click', () => {
        setSelectedZone(zone);
      });

      markersRef.current.push(marker);
    });
  }, [filterLevel]);

  // Quick pan to zone
  const handleSelectZone = (zone) => {
    setSelectedZone(zone);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(zone.coordinates, 12, {
        duration: 1.2
      });
    }
  };

  const handleResetView = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([-3.75, -73.45], 9, { duration: 1 });
    }
  };

  return (
    <section id="mapa" className="section-container">
      <div className="section-header">
        <span className="section-tag">Cartografía de Amenazas Hídricas</span>
        <h2 className="section-title">Mapa Interactivo de Zonas Afectadas del Río Nanay</h2>
        <p className="section-subtitle">
          Explora los puntos de monitoreo a lo largo de los 315 km de cuenca. Desde los focos clandestinos de dragas en el Alto Nanay hasta la bocatoma de agua potable de Sedaloreto y la desembocadura en Bellavista.
        </p>
      </div>

      {/* Filter and Quick Action Bar */}
      <div className="map-toolbar">
        <div className="filter-group">
          <span className="filter-label">
            <Filter size={15} /> Filtrar por nivel:
          </span>
          <button 
            className={`btn-pill ${filterLevel === 'all' ? 'active' : ''}`}
            onClick={() => setFilterLevel('all')}
          >
            Todas ({AFFECTED_ZONES.length})
          </button>
          <button 
            className={`btn-pill pill-critical ${filterLevel === 'critical' ? 'active' : ''}`}
            onClick={() => setFilterLevel('critical')}
          >
            Crítico (2)
          </button>
          <button 
            className={`btn-pill pill-high ${filterLevel === 'high' ? 'active' : ''}`}
            onClick={() => setFilterLevel('high')}
          >
            Alto (2)
          </button>
          <button 
            className={`btn-pill pill-warning ${filterLevel === 'warning' ? 'active' : ''}`}
            onClick={() => setFilterLevel('warning')}
          >
            Alerta (2)
          </button>
        </div>

        <div className="quick-nav-group">
          <span className="quick-label">Saltar a foco:</span>
          <button className="btn-quick" onClick={() => handleSelectZone(AFFECTED_ZONES[0])}>Alto Nanay (Dragas)</button>
          <button className="btn-quick" onClick={() => handleSelectZone(AFFECTED_ZONES[4])}>Bocatoma Agua Iquitos</button>
          <button className="btn-quick" onClick={() => handleSelectZone(AFFECTED_ZONES[5])}>Bellavista Nanay</button>
          <button className="btn-quick reset" onClick={handleResetView}>
            <Navigation size={14} /> Cuenca Completa
          </button>
        </div>
      </div>

      {/* Map + Inspector Grid */}
      <div className="map-layout-grid">
        {/* Leaflet Map Box */}
        <div className="map-box-wrapper">
          <div ref={mapContainerRef} className="map-canvas"></div>
          
          {/* Map Legend Overlay */}
          <div className="map-legend-overlay">
            <h5 className="legend-title">Simbología del Río</h5>
            <div className="legend-item">
              <span className="legend-dot dot-critical"></span>
              <span>Riesgo Crítico (Mercurio &gt; 8x ECA)</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot dot-high"></span>
              <span>Riesgo Alto (Hidrocarburos y dragas)</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot dot-warning"></span>
              <span>Alerta / Plásticos & Turismo</span>
            </div>
            <div className="legend-item">
              <span className="legend-line"></span>
              <span>Cauce Río Nanay (Aguas Negras)</span>
            </div>
          </div>
        </div>

        {/* Selected Zone Inspector Panel */}
        <div className="zone-inspector-card">
          <div className="inspector-header">
            <div className="inspector-badge-row">
              <span className={`badge-risk ${selectedZone.level}`}>
                {selectedZone.level === 'critical' ? <AlertTriangle size={14} /> : <Info size={14} />}
                {selectedZone.levelLabel}
              </span>
              <span className="coords-text">
                Lat: {selectedZone.coordinates[0].toFixed(3)}, Lon: {selectedZone.coordinates[1].toFixed(3)}
              </span>
            </div>
            <h3 className="inspector-zone-name">{selectedZone.name}</h3>
          </div>

          <div className="inspector-content">
            <div className="param-item">
              <span className="param-label">Contaminante Principal:</span>
              <span className="param-value alert-text">{selectedZone.pollutant}</span>
            </div>

            <div className="param-item">
              <span className="param-label">Origen de la Contaminación:</span>
              <span className="param-value">{selectedZone.source}</span>
            </div>

            <div className="param-item-desc">
              <span className="param-label">Diagnóstico de Impacto:</span>
              <p className="param-desc-text">{selectedZone.impactDesc}</p>
            </div>

            {/* Quality Mini-Metrics */}
            <div className="mini-metrics-grid">
              <div className="metric-box">
                <span className="metric-title">Nivel de Mercurio</span>
                <span className="metric-data red-data">{selectedZone.mercuryLevel}</span>
              </div>
              <div className="metric-box">
                <span className="metric-title">Turbidez Medida</span>
                <span className="metric-data orange-data">{selectedZone.turbidity}</span>
              </div>
              <div className="metric-box">
                <span className="metric-title">pH Fluvial</span>
                <span className="metric-data cyan-data">{selectedZone.ph}</span>
              </div>
            </div>

            <div className="param-item">
              <span className="param-label">Poblaciones Vulnerables:</span>
              <div className="tags-container">
                {selectedZone.communities.map((comm, idx) => (
                  <span key={idx} className="community-tag">{comm}</span>
                ))}
              </div>
            </div>

            <div className="param-item-desc">
              <span className="param-label">Estatus de Intervención:</span>
              <p className="status-text">{selectedZone.status}</p>
            </div>

            <div className="recommendation-box">
              <ShieldCheck size={18} className="rec-icon" />
              <div>
                <strong>Acción recomendada:</strong>
                <p>{selectedZone.recommendations}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
