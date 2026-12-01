import { useState, useRef, useEffect } from 'react';
import { Radio, RefreshCw, MapPin, X, GripVertical, ChevronRight, ShieldAlert, Pause, Play } from 'lucide-react';
import { REAL_TIME_ALERTS } from '../data/observatorioData';

export default function GloFASLiveWidget({
  alerts = REAL_TIME_ALERTS,
  alertsMeta,
  onRefreshAlerts,
  onFocusPointOnMap,
  onGoToThreats
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [autoMove, setAutoMove] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [severityFilter, setSeverityFilter] = useState('all');

  const initialX = typeof window !== 'undefined' ? Math.max(24, window.innerWidth - 280) : 40;
  const initialY = typeof window !== 'undefined' ? Math.max(120, window.innerHeight - 100) : 320;

  const [position, setPosition] = useState({ x: initialX, y: initialY });

  const posRef = useRef({ x: initialX, y: initialY });
  const velRef = useRef({ vx: 78, vy: -54 });
  const dragRef = useRef({ dragging: false, moved: false, startX: 0, startY: 0, origX: 0, origY: 0 });
  const widgetRef = useRef(null);

  // Autonomous smooth gliding across the entire viewport
  useEffect(() => {
    if (!autoMove || isOpen || isHovered) return;

    let frameId;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!dragRef.current.dragging && widgetRef.current) {
        const pillWidth = widgetRef.current.offsetWidth || 210;
        const pillHeight = widgetRef.current.offsetHeight || 44;
        const minX = 14;
        const minY = 96;
        const maxX = Math.max(minX, window.innerWidth - pillWidth - 14);
        const maxY = Math.max(minY, window.innerHeight - pillHeight - 14);

        let nextX = posRef.current.x + velRef.current.vx * dt;
        let nextY = posRef.current.y + velRef.current.vy * dt;

        if (nextX <= minX) {
          nextX = minX;
          velRef.current.vx = Math.abs(velRef.current.vx);
        } else if (nextX >= maxX) {
          nextX = maxX;
          velRef.current.vx = -Math.abs(velRef.current.vx);
        }

        if (nextY <= minY) {
          nextY = minY;
          velRef.current.vy = Math.abs(velRef.current.vy);
        } else if (nextY >= maxY) {
          nextY = maxY;
          velRef.current.vy = -Math.abs(velRef.current.vy);
        }

        posRef.current = { x: nextX, y: nextY };
        widgetRef.current.style.left = `${nextX}px`;
        widgetRef.current.style.top = `${nextY}px`;
      }

      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [autoMove, isOpen, isHovered]);

  useEffect(() => {
    const handleResize = () => {
      const pillWidth = widgetRef.current?.offsetWidth || 220;
      const maxX = Math.max(14, window.innerWidth - pillWidth - 14);
      const maxY = Math.max(96, window.innerHeight - 64);
      const clamped = {
        x: Math.min(Math.max(14, posRef.current.x), maxX),
        y: Math.min(Math.max(96, posRef.current.y), maxY)
      };
      posRef.current = clamped;
      setPosition(clamped);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleOpen = () => {
    setPosition({ ...posRef.current });
    setIsOpen((prev) => !prev);
  };

  const handlePointerDown = (e) => {
    if (e.target.closest('button.glofas-panel-action')) return;
    dragRef.current = {
      dragging: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origX: posRef.current.x,
      origY: posRef.current.y
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.dragging) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragRef.current.moved = true;
    }
    const maxX = Math.max(14, window.innerWidth - (widgetRef.current?.offsetWidth || 220) - 14);
    const maxY = Math.max(96, window.innerHeight - 64);
    const next = {
      x: Math.min(Math.max(14, dragRef.current.origX + dx), maxX),
      y: Math.min(Math.max(96, dragRef.current.origY + dy), maxY)
    };
    posRef.current = next;
    if (widgetRef.current) {
      widgetRef.current.style.left = `${next.x}px`;
      widgetRef.current.style.top = `${next.y}px`;
    }
  };

  const handlePointerUp = () => {
    const wasMoved = dragRef.current.moved;
    dragRef.current.dragging = false;
    setPosition({ ...posRef.current });
    if (!wasMoved) {
      toggleOpen();
    }
  };

  const activeAlerts = alerts?.length ? alerts : REAL_TIME_ALERTS;
  const redCount = activeAlerts.filter((a) => a.severity === 'red').length;
  const orangeCount = activeAlerts.filter((a) => a.severity === 'orange').length;
  const filtered = severityFilter === 'all'
    ? activeAlerts
    : activeAlerts.filter((a) => a.severity === severityFilter);

  const openUpward = position.y > (typeof window !== 'undefined' ? window.innerHeight * 0.45 : 350);
  const alignRight = position.x > (typeof window !== 'undefined' ? window.innerWidth * 0.5 : 500);

  return (
    <div
      ref={widgetRef}
      className="glofas-floating-dock no-print"
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Autonomous Moving & Draggable Live Pill */}
      <div
        className={`glofas-floating-pill ${isOpen ? 'is-open' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleOpen();
          }
        }}
        title="Se mueve solo por toda la página • Pasa el cursor para pausar o haz clic para ver alertas GloFAS en vivo"
      >
        <GripVertical size={14} className="glofas-grip-icon" />
        <span className="glofas-live-dot"></span>
        <span className="glofas-pill-title">
          {alertsMeta?.source === 'live' ? 'GloFAS En Vivo' : 'Monitor GloFAS'}
        </span>
        <span className="glofas-pill-count">{activeAlerts.length}</span>
      </div>

      {/* Interactive Live Alerts Drawer */}
      {isOpen && (
        <div
          className={`glofas-popover-panel ${openUpward ? 'open-up' : 'open-down'} ${alignRight ? 'align-right' : 'align-left'}`}
        >
          <div className="glofas-popover-header">
            <div className="glofas-header-title">
              <Radio size={15} className="radio-pulse" />
              <div>
                <strong>Copernicus GloFAS En Vivo</strong>
                <span>
                  {alertsMeta?.lastUpdated
                    ? `Actualizado: ${alertsMeta.lastUpdated}`
                    : 'Red de vigilancia hidrológica'}
                </span>
              </div>
            </div>
            <div className="glofas-header-btns">
              <button
                type="button"
                className="glofas-panel-action glofas-icon-btn"
                onClick={() => setAutoMove((prev) => !prev)}
                title={autoMove ? 'Pausar desplazamiento automático' : 'Reanudar desplazamiento automático'}
              >
                {autoMove ? <Pause size={13} /> : <Play size={13} />}
              </button>
              {onRefreshAlerts && (
                <button
                  type="button"
                  className="glofas-panel-action glofas-icon-btn"
                  onClick={onRefreshAlerts}
                  disabled={alertsMeta?.loading}
                  title="Actualizar lecturas en vivo"
                >
                  <RefreshCw size={14} className={alertsMeta?.loading ? 'spin-icon' : ''} />
                </button>
              )}
              <button
                type="button"
                className="glofas-panel-action glofas-icon-btn"
                onClick={() => setIsOpen(false)}
                title="Cerrar panel"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          <div className="glofas-quick-filters">
            {[
              { id: 'all', label: `Todas (${activeAlerts.length})` },
              { id: 'red', label: `Roja (${redCount})` },
              { id: 'orange', label: `Naranja (${orangeCount})` }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`glofas-panel-action glofas-filter-chip ${severityFilter === tab.id ? 'active' : ''}`}
                onClick={() => setSeverityFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="glofas-alerts-scroll">
            {filtered.slice(0, 8).map((alert) => (
              <button
                key={alert.id}
                type="button"
                className={`glofas-panel-action glofas-alert-row severity-${alert.severity}`}
                onClick={() => {
                  if (onFocusPointOnMap && alert.pointId) {
                    onFocusPointOnMap(alert.pointId);
                    setIsOpen(false);
                  }
                }}
              >
                <span className={`alert-dot dot-${alert.severity}`}></span>
                <div className="glofas-row-info">
                  <strong>{alert.cuenca}</strong>
                  <span>
                    {alert.caudalActual
                      ? `Caudal: ${alert.caudalActual} • 72h: ${alert.picoPronostico72h}`
                      : alert.type}
                  </span>
                </div>
                <MapPin size={14} className="glofas-row-pin" />
              </button>
            ))}
          </div>

          <div className="glofas-popover-footer">
            <button
              type="button"
              className="glofas-panel-action glofas-footer-link"
              onClick={() => {
                if (onGoToThreats) onGoToThreats();
                setIsOpen(false);
              }}
            >
              <ShieldAlert size={14} />
              <span>Ver análisis completo de amenazas</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
