import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { GIS_LAYERS, GIS_MAP_POINTS } from '../data/observatorioData';
import { 
  Layers, Search, MapPin, ZoomIn, ZoomOut, Filter, 
  Info, Eye, EyeOff, Compass, RefreshCw 
} from 'lucide-react';

const BASE_MAPS = {
  normal: {
    label: 'Normal',
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    fallbackUrl: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    options: {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19
    }
  },
  satellite: {
    label: 'Satélite',
    url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    fallbackUrl: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
    options: {
      attribution: '&copy; Esri World Imagery',
      maxZoom: 18
    }
  },
  hybrid: {
    label: 'Híbrido',
    url: 'https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
    fallbackUrl: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    options: {
      subdomains: ['0', '1', '2', '3'],
      attribution: '&copy; Google Satellite Hybrid',
      maxZoom: 19
    }
  },
  terrain: {
    label: 'Relieve',
    url: 'https://mt{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}',
    fallbackUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    options: {
      subdomains: ['0', '1', '2', '3'],
      attribution: '&copy; Google Terrain',
      maxZoom: 17
    }
  },
  topo: {
    label: 'Topográfico',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    fallbackUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    options: {
      subdomains: ['a', 'b', 'c'],
      attribution: '&copy; OpenTopoMap (SRTM)',
      maxZoom: 17
    }
  },
  dark: {
    label: 'Oscuro GIS',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    fallbackUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    options: {
      subdomains: ['a', 'b', 'c', 'd'],
      attribution: '&copy; CARTO Dark Matter',
      maxZoom: 19
    }
  }
};

export default function GisMapModule({
  livePointMetrics = {},
  alertsMeta,
  onRefreshAlerts,
  focusedPointRequest
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersGroupRef = useRef({});
  const markersByIdRef = useRef({});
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

  const [activeBaseMap, setActiveBaseMap] = useState('normal');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPoint, setSelectedPoint] = useState(GIS_MAP_POINTS[0]);
  const [filterRegion, setFilterRegion] = useState('all');
  const [cursorCoords, setCursorCoords] = useState({ lat: -9.5, lng: -75.2 });

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    // Center map over Peru [-9.5, -75.2]
    const map = L.map(mapContainerRef.current, {
      center: [-9.5, -75.2],
      zoom: 6,
      minZoom: 4,
      maxZoom: 18,
      scrollWheelZoom: true
    });

    mapInstanceRef.current = map;

    // Metric scale control
    L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(map);

    map.on('mousemove', (e) => {
      setCursorCoords({ lat: e.latlng.lat, lng: e.latlng.lng });
    });

    // Create marker layers groups
    GIS_LAYERS.forEach(l => {
      markersGroupRef.current[l.id] = L.layerGroup().addTo(map);
    });

    const resizeTimer = setTimeout(() => {
      map.invalidateSize();
    }, 150);

    const handleResize = () => map.invalidateSize();
    window.addEventListener('resize', handleResize);

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined' && mapContainerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        map.invalidateSize();
      });
      resizeObserver.observe(mapContainerRef.current);
    }

    let intersectionObserver;
    if (typeof IntersectionObserver !== 'undefined' && mapContainerRef.current) {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            map.invalidateSize();
          }
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(mapContainerRef.current);
    }

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      if (resizeObserver) resizeObserver.disconnect();
      if (intersectionObserver) intersectionObserver.disconnect();
      map.remove();
      mapInstanceRef.current = null;
      baseTilesRef.current = null;
    };
  }, []);

  // Create/replace Base Map Tile Layer cleanly when activeBaseMap changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (baseTilesRef.current) {
      map.removeLayer(baseTilesRef.current);
      baseTilesRef.current = null;
    }

    const cfg = BASE_MAPS[activeBaseMap] || BASE_MAPS.normal;
    let switchedFallback = false;
    const layer = L.tileLayer(cfg.url, cfg.options).addTo(map);
    layer.bringToBack();

    layer.on('tileerror', () => {
      if (!switchedFallback && cfg.fallbackUrl) {
        switchedFallback = true;
        layer.setUrl(cfg.fallbackUrl);
      }
    });

    baseTilesRef.current = layer;
  }, [activeBaseMap]);

  // Update Points and Layer Visibility
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear all markers from all groups
    Object.values(markersGroupRef.current).forEach(group => group.clearLayers());
    markersByIdRef.current = {};

    const normalizeText = (str) =>
      str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    // Filter points by search and region
    const filteredPoints = GIS_MAP_POINTS.filter(pt => {
      const q = normalizeText(searchQuery);
      const matchesSearch = normalizeText(pt.name).includes(q) ||
                            normalizeText(pt.cuenca).includes(q) ||
                            normalizeText(pt.region).includes(q);
      const matchesRegion = filterRegion === 'all' || normalizeText(pt.region).includes(normalizeText(filterRegion));
      return matchesSearch && matchesRegion;
    });

    // Populate layers that are currently active
    filteredPoints.forEach(pt => {
      if (activeLayers[pt.layer] && markersGroupRef.current[pt.layer]) {
        const layerInfo = GIS_LAYERS.find(l => l.id === pt.layer);
        const liveData = livePointMetrics[pt.id];
        const mergedDetails = liveData ? { ...pt.details, ...liveData } : pt.details;
        const mergedPoint = { ...pt, details: mergedDetails };

        const alertLevel = mergedDetails?.alerta || '';
        const isAlert = pt.layer === 'puntos_criticos';
        let pinColor = layerInfo ? layerInfo.color : '#0284c7';

        if (isAlert) {
          if (alertLevel.toLowerCase().includes('rojo')) pinColor = '#ef4444';
          else if (alertLevel.toLowerCase().includes('naranja')) pinColor = '#f97316';
          else if (alertLevel.toLowerCase().includes('amarillo')) pinColor = '#eab308';
          else if (alertLevel.toLowerCase().includes('verde')) pinColor = '#10b981';
        }

        // Custom styled div icon
        const iconHtml = `
          <div class="gis-marker-pin ${isAlert ? 'is-alert' : ''}" style="background-color: ${pinColor}; box-shadow: 0 0 12px ${pinColor}aa; --alert-glow: ${pinColor};">
            <div class="marker-inner-dot"></div>
          </div>
        `;

        const customIcon = L.divIcon({
          html: iconHtml,
          className: 'leaflet-gis-icon',
          iconSize: isAlert ? [28, 28] : [24, 24],
          iconAnchor: isAlert ? [14, 14] : [12, 12],
          popupAnchor: [0, -14]
        });

        const marker = L.marker(pt.coordinates, { icon: customIcon });

        const popupContent = `
          <div class="gis-popup-card">
            <span class="popup-layer-tag" style="color: ${pinColor};">${layerInfo ? layerInfo.name : pt.layer}</span>
            <h4 class="popup-title">${pt.name}</h4>
            ${alertLevel ? `<div class="popup-alert-pill" style="background: ${pinColor}22; color: ${pinColor}; border: 1px solid ${pinColor}66;">${alertLevel}</div>` : ''}
            ${liveData?.caudalActual ? `<div class="popup-live-discharge">Caudal hoy: <strong>${liveData.caudalActual}</strong> (72h máx: ${liveData.picoPronostico72h})</div>` : ''}
            <div class="popup-meta">
              <span><strong>Cuenca:</strong> ${pt.cuenca}</span>
              <span><strong>Región:</strong> ${pt.region}</span>
            </div>
          </div>
        `;

        marker.bindPopup(popupContent);

        marker.on('click', () => {
          setSelectedPoint(mergedPoint);
        });

        markersByIdRef.current[pt.id] = marker;
        markersGroupRef.current[pt.layer].addLayer(marker);
      }
    });
  }, [activeLayers, searchQuery, filterRegion, livePointMetrics]);

  // Focus and zoom to a point when triggered externally (ticker or GloFAS floating widget)
  useEffect(() => {
    if (!focusedPointRequest?.id) return;
    const pt = GIS_MAP_POINTS.find((p) => p.id === focusedPointRequest.id);
    if (!pt) return;

    setActiveLayers((prev) => (prev[pt.layer] ? prev : { ...prev, [pt.layer]: true }));

    const liveData = livePointMetrics[pt.id];
    setSelectedPoint(liveData ? { ...pt, details: { ...pt.details, ...liveData } } : pt);

    const map = mapInstanceRef.current;
    if (map) {
      map.flyTo(pt.coordinates, 10, { duration: 1.1 });
      setTimeout(() => {
        const marker = markersByIdRef.current[pt.id];
        if (marker) marker.openPopup();
      }, 450);
    }
  }, [focusedPointRequest, livePointMetrics]);

  const alertPointsCount = GIS_MAP_POINTS.filter(pt => pt.layer === 'puntos_criticos').length;

  const focusOnlyAlerts = () => {
    setActiveLayers(prev => {
      const updated = {};
      Object.keys(prev).forEach(k => {
        updated[k] = k === 'puntos_criticos';
      });
      return updated;
    });
    handleResetPeruView();
  };

  const findPoint = (id) => GIS_MAP_POINTS.find(p => p.id === id) || GIS_MAP_POINTS[0];

  const toggleLayer = (layerId) => {
    setActiveLayers(prev => ({
      ...prev,
      [layerId]: !prev[layerId]
    }));
  };

  const handleZoomToPoint = (point) => {
    const liveData = livePointMetrics[point.id];
    setSelectedPoint(liveData ? { ...point, details: { ...point.details, ...liveData } } : point);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(point.coordinates, 11, { duration: 1.2 });
    }
  };

  const activeSelectedPoint = selectedPoint
    ? (livePointMetrics[selectedPoint.id]
      ? { ...selectedPoint, details: { ...selectedPoint.details, ...livePointMetrics[selectedPoint.id] } }
      : selectedPoint)
    : null;

  const handleResetPeruView = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([-9.5, -75.2], 6, { duration: 1 });
    }
  };

  return (
    <div className="gis-module-container">
      <div className="module-intro-header">
        <div className="intro-badge">
          <Layers size={16} />
          <span>Visor Geoespacial Interactivo • 10 Capas Temáticas OGC</span>
        </div>
        <h2 className="module-title">Mapa Interactivo GIS y Alertas Hídricas</h2>
        <p className="module-subtitle">
          Explora en un solo mapa la red hidrográfica nacional, embalses, estaciones telemétricas, puntos de calidad ECA y alertas hídricas en tiempo real.
        </p>
      </div>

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
            <option value="tumbes">Tumbes (Río Tumbes)</option>
            <option value="lambayeque">Lambayeque (La Leche / Tinajones)</option>
            <option value="la libertad">La Libertad (Moche / Santa)</option>
            <option value="ancash">Áncash (Santa / Glaciares)</option>
            <option value="puno">Puno (Lago Titicaca / Ramis)</option>
            <option value="arequipa">Arequipa (Chili)</option>
            <option value="cusco">Cusco (Vilcanota)</option>
            <option value="junin">Junín (Mantaro)</option>
            <option value="san martin">San Martín (Huallaga)</option>
            <option value="ucayali">Ucayali (Río Ucayali)</option>
            <option value="madre de dios">Madre de Dios (Malinowski)</option>
          </select>
        </div>

        {/* Base Map Switcher */}
        <div className="gis-basemap-switcher">
          <span className="basemap-label">Mapa Base:</span>
          {Object.entries(BASE_MAPS).map(([key, cfg]) => (
            <button
              key={key}
              type="button"
              className={`btn-basemap ${activeBaseMap === key ? 'active' : ''}`}
              onClick={() => setActiveBaseMap(key)}
            >
              {cfg.label}
            </button>
          ))}
        </div>

        <button className="btn-alerts-focus" onClick={focusOnlyAlerts} title="Mostrar solo alertas hídricas en el mapa">
          <span className="alert-count-dot"></span>
          <span>Alertas Hídricas ({alertPointsCount})</span>
        </button>

        {onRefreshAlerts && (
          <button
            className="btn-live-sync"
            onClick={onRefreshAlerts}
            disabled={alertsMeta?.loading}
            title={alertsMeta?.lastUpdated ? `Fuente: Copernicus GloFAS • Última lectura: ${alertsMeta.lastUpdated}` : 'Sincronizar datos en vivo de Copernicus GloFAS'}
          >
            <RefreshCw size={14} className={alertsMeta?.loading ? 'spin-icon' : ''} />
            <span>{alertsMeta?.source === 'live' ? 'GloFAS En Vivo' : 'Sincronizar'}</span>
          </button>
        )}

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
            <h5>Focos Geográficos y Alertas:</h5>
            <div className="quick-bookmarks-tags">
              <button onClick={() => handleZoomToPoint(findPoint('rio-nanay'))}>Río Nanay (Loreto)</button>
              <button onClick={() => handleZoomToPoint(findPoint('critico-alto-nanay'))}>Alerta Alto Nanay</button>
              <button onClick={() => handleZoomToPoint(findPoint('critico-huaylas-palcacocha'))}>Alerta Palcacocha</button>
              <button onClick={() => handleZoomToPoint(findPoint('rio-rimac'))}>Río Rímac (Lima)</button>
              <button onClick={() => handleZoomToPoint(findPoint('embalse-poechos'))}>Embalse Poechos (Piura)</button>
              <button onClick={() => handleZoomToPoint(findPoint('critico-ramis-azangaro'))}>Alerta Ramis (Puno)</button>
            </div>
          </div>
        </div>

        {/* Leaflet Map Viewer (Center) */}
        <div className="gis-map-canvas-wrapper" style={{ height: '100%', minHeight: '600px' }}>
          <div ref={mapContainerRef} className="gis-map-element" style={{ width: '100%', height: '100%', minHeight: '600px' }}></div>
          <div className="gis-map-hud-bar">
            <span className="hud-basemap-tag">{BASE_MAPS[activeBaseMap]?.label}</span>
            <span className="hud-coords">
              Lat {cursorCoords.lat.toFixed(4)} • Lon {cursorCoords.lng.toFixed(4)}
            </span>
            <div className="hud-zoom-actions">
              <button type="button" onClick={() => mapInstanceRef.current?.zoomIn()} title="Acercar" aria-label="Acercar mapa">
                <ZoomIn size={14} />
              </button>
              <button type="button" onClick={() => mapInstanceRef.current?.zoomOut()} title="Alejar" aria-label="Alejar mapa">
                <ZoomOut size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Feature Inspector Panel (Right) */}
        <div className="gis-inspector-panel">
          <div className="inspector-panel-header">
            <Info size={18} />
            <h4>Ficha Técnica del Elemento</h4>
          </div>

          {activeSelectedPoint ? (
            <div className="inspector-card-body">
              <div className="point-badge-row">
                <span className="badge-layer-tag">{activeSelectedPoint.layer.toUpperCase()}</span>
                <span className="point-region-tag">{activeSelectedPoint.region}</span>
              </div>

              <h3 className="point-name">{activeSelectedPoint.name}</h3>

              <div className="point-geo-coords">
                <span>Lat: {activeSelectedPoint.coordinates[0].toFixed(4)}</span>
                <span>Lon: {activeSelectedPoint.coordinates[1].toFixed(4)}</span>
              </div>

              <div className="point-attributes-table">
                <div className="attr-row">
                  <span className="attr-key">Cuenca Hidrográfica:</span>
                  <span className="attr-val highlight">{activeSelectedPoint.cuenca}</span>
                </div>

                {Object.entries(activeSelectedPoint.details)
                  .filter(([key]) => key !== 'severity')
                  .map(([key, val]) => (
                  <div key={key} className="attr-row">
                    <span className="attr-key">{key.replace(/([A-Z])/g, ' $1').toLowerCase()}:</span>
                    <span className="attr-val">{val}</span>
                  </div>
                ))}
              </div>

              <div className="point-actions-footer">
                <button 
                  className="btn-zoom-feature"
                  onClick={() => handleZoomToPoint(activeSelectedPoint)}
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
