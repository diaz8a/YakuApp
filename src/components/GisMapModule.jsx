import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { GIS_LAYERS, GIS_MAP_POINTS } from '../data/observatorioData';
import { 
  Layers, Search, MapPin, ZoomIn, ZoomOut, Filter, 
  Info, Check, Eye, EyeOff, Radio, SlidersHorizontal, Compass 
} from 'lucide-react';

export default function GisMapModule() {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersGroupRef = useRef({});
  const baseTilesRef = useRef(null);

  // Active layers state (10 thematic layers)
  const [activeLayers, setActiveLayers] = useState({
    rios: true,
    lagunas: true,
    acuiferos: false,
    embalses: true,
    estaciones: true,
    infraestructura: false,
    pozos: false,
    fajas: false,
    puntos_criticos: true,
    calidad: true
  });

  const [activeBaseMap, setActiveBaseMap] = useState('osm');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPoint, setSelectedPoint] = useState(GIS_MAP_POINTS[0]);
  const [filterRegion, setFilterRegion] = useState('all');

  // Base Map Tile URLs
  const baseMapTiles = {
    osm: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    topo: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png'
  };

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    // Center map over Peru [-9.19, -75.01]
    const map = L.map(mapContainerRef.current, {
      center: [-9.5, -75.2],
      zoom: 6,
      minZoom: 5,
      maxZoom: 17,
      scrollWheelZoom: true
    });

    mapInstanceRef.current = map;

    // Add base tile layer
    const baseLayer = L.tileLayer(baseMapTiles[activeBaseMap], {
      attribution: '&copy; OpenStreetMap | IGN Perú • OHI'
    }).addTo(map);

    baseTilesRef.current = baseLayer;

    // Create marker layers groups
    GIS_LAYERS.forEach(l => {
      markersGroupRef.current[l.id] = L.layerGroup().addTo(map);
    });

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Handle Base Map Switch
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !baseTilesRef.current) return;

    baseTilesRef.current.setUrl(baseMapTiles[activeBaseMap]);
  }, [activeBaseMap]);

  // Update Points and Layer Visibility
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear all markers from all groups
    Object.values(markersGroupRef.current).forEach(group => group.clearLayers());

    // Filter points by search and region
    const filteredPoints = GIS_MAP_POINTS.filter(pt => {
      const matchesSearch = pt.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            pt.cuenca.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            pt.region.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRegion = filterRegion === 'all' || pt.region.toLowerCase().includes(filterRegion.toLowerCase());
      return matchesSearch && matchesRegion;
    });

    // Populate layers that are currently active
    filteredPoints.forEach(pt => {
      if (activeLayers[pt.layer] && markersGroupRef.current[pt.layer]) {
        const layerInfo = GIS_LAYERS.find(l => l.id === pt.layer);
        const pinColor = layerInfo ? layerInfo.color : '#0284c7';

        // Custom styled div icon
        const iconHtml = `
          <div class="gis-marker-pin" style="background-color: ${pinColor}; box-shadow: 0 0 12px ${pinColor}99;">
            <div class="marker-inner-dot"></div>
          </div>
        `;

        const customIcon = L.divIcon({
          html: iconHtml,
          className: 'leaflet-gis-icon',
          iconSize: [24, 24],
          iconAnchor: [12, 12],
          popupAnchor: [0, -14]
        });

        const marker = L.marker(pt.coordinates, { icon: customIcon });

        const popupContent = `
          <div class="gis-popup-card">
            <span class="popup-layer-tag" style="color: ${pinColor};">${layerInfo ? layerInfo.name : pt.layer}</span>
            <h4 class="popup-title">${pt.name}</h4>
            <div class="popup-meta">
              <span><strong>Cuenca:</strong> ${pt.cuenca}</span>
              <span><strong>Región:</strong> ${pt.region}</span>
            </div>
          </div>
        `;

        marker.bindPopup(popupContent);

        marker.on('click', () => {
          setSelectedPoint(pt);
        });

        markersGroupRef.current[pt.layer].addLayer(marker);
      }
    });
  }, [activeLayers, searchQuery, filterRegion]);

  const toggleLayer = (layerId) => {
    setActiveLayers(prev => ({
      ...prev,
      [layerId]: !prev[layerId]
    }));
  };

  const handleZoomToPoint = (point) => {
    setSelectedPoint(point);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(point.coordinates, 11, { duration: 1.2 });
    }
  };

  const handleResetPeruView = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([-9.5, -75.2], 6, { duration: 1 });
    }
  };

  return (
    <div className="gis-module-container">
      {/* Top Search & Filter Bar */}
      <div className="gis-top-bar">
        <div className="gis-search-box">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Buscar río, embalse, estación, cuenca o región..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="gis-search-input"
          />
          {searchQuery && (
            <button className="btn-clear-search" onClick={() => setSearchQuery('')}>✕</button>
          )}
        </div>

        {/* Region Filter */}
        <div className="gis-filter-select-wrapper">
          <Filter size={15} />
          <select 
            value={filterRegion} 
            onChange={(e) => setFilterRegion(e.target.value)}
            className="gis-region-select"
          >
            <option value="all">Todas las Regiones</option>
            <option value="loreto">Loreto (Amazonas / Nanay)</option>
            <option value="lima">Lima (Rímac / Chillón)</option>
            <option value="piura">Piura (Chira-Piura)</option>
            <option value="puno">Puno (Lago Titicaca)</option>
            <option value="arequipa">Arequipa (Chili)</option>
            <option value="ancash">Áncash (Santa / Glaciares)</option>
          </select>
        </div>

        {/* Base Map Switcher */}
        <div className="gis-basemap-switcher">
          <span className="basemap-label">Mapa Base:</span>
          <button 
            className={`btn-basemap ${activeBaseMap === 'osm' ? 'active' : ''}`}
            onClick={() => setActiveBaseMap('osm')}
          >
            Calles / OSM
          </button>
          <button 
            className={`btn-basemap ${activeBaseMap === 'satellite' ? 'active' : ''}`}
            onClick={() => setActiveBaseMap('satellite')}
          >
            Satélite
          </button>
          <button 
            className={`btn-basemap ${activeBaseMap === 'topo' ? 'active' : ''}`}
            onClick={() => setActiveBaseMap('topo')}
          >
            Relieve / Topo
          </button>
        </div>

        <button className="btn-reset-view" onClick={handleResetPeruView}>
          <Compass size={16} />
          <span>Vista Nacional</span>
        </button>
      </div>

      {/* Main Map Workspace Layout */}
      <div className="gis-workspace-grid">
        {/* Layer Manager Panel (Left) */}
        <div className="gis-layers-panel">
          <div className="layers-panel-header">
            <Layers size={18} />
            <h4>Capas Temáticas GIS ({GIS_LAYERS.length})</h4>
          </div>

          <div className="layers-list-scroll">
            {GIS_LAYERS.map(layer => {
              const isActive = activeLayers[layer.id];
              return (
                <div 
                  key={layer.id} 
                  className={`layer-toggle-row ${isActive ? 'layer-active' : ''}`}
                  onClick={() => toggleLayer(layer.id)}
                >
                  <div className="layer-color-indicator" style={{ backgroundColor: layer.color }}></div>
                  <span className="layer-name">{layer.name}</span>
                  <div className="layer-toggle-action">
                    {isActive ? <Eye size={16} className="eye-on" /> : <EyeOff size={16} className="eye-off" />}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="quick-bookmarks-section">
            <h5>Focos Geográficos Rápidos:</h5>
            <div className="quick-bookmarks-tags">
              <button onClick={() => handleZoomToPoint(GIS_MAP_POINTS[1])}>Río Nanay (Loreto)</button>
              <button onClick={() => handleZoomToPoint(GIS_MAP_POINTS[2])}>Río Rímac (Lima)</button>
              <button onClick={() => handleZoomToPoint(GIS_MAP_POINTS[5])}>Embalse Poechos (Piura)</button>
              <button onClick={() => handleZoomToPoint(GIS_MAP_POINTS[11])}>Lago Titicaca (Puno)</button>
            </div>
          </div>
        </div>

        {/* Leaflet Map Viewer (Center) */}
        <div className="gis-map-canvas-wrapper">
          <div ref={mapContainerRef} className="gis-map-element"></div>
        </div>

        {/* Feature Inspector Panel (Right) */}
        <div className="gis-inspector-panel">
          <div className="inspector-panel-header">
            <Info size={18} />
            <h4>Ficha Técnica del Elemento</h4>
          </div>

          {selectedPoint ? (
            <div className="inspector-card-body">
              <div className="point-badge-row">
                <span className="badge-layer-tag">{selectedPoint.layer.toUpperCase()}</span>
                <span className="point-region-tag">{selectedPoint.region}</span>
              </div>

              <h3 className="point-name">{selectedPoint.name}</h3>

              <div className="point-geo-coords">
                <span>Lat: {selectedPoint.coordinates[0].toFixed(4)}</span>
                <span>Lon: {selectedPoint.coordinates[1].toFixed(4)}</span>
              </div>

              <div className="point-attributes-table">
                <div className="attr-row">
                  <span className="attr-key">Cuenca Hidrográfica:</span>
                  <span className="attr-val highlight">{selectedPoint.cuenca}</span>
                </div>

                {Object.entries(selectedPoint.details).map(([key, val]) => (
                  <div key={key} className="attr-row">
                    <span className="attr-key">{key.replace(/([A-Z])/g, ' $1').toLowerCase()}:</span>
                    <span className="attr-val">{val}</span>
                  </div>
                ))}
              </div>

              <div className="point-actions-footer">
                <button 
                  className="btn-zoom-feature"
                  onClick={() => handleZoomToPoint(selectedPoint)}
                >
                  <MapPin size={16} />
                  <span>Centrar en este punto</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="empty-inspector">
              <p>Haz clic en cualquier punto del mapa para inspeccionar sus atributos técnicos.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
