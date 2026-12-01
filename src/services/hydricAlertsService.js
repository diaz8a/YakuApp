import { GIS_MAP_POINTS, REAL_TIME_ALERTS } from '../data/observatorioData';

const GLOFAS_API_URL = 'https://flood-api.open-meteo.com/v1/flood';
const CACHE_KEY = 'ohi_glofas_live_alerts_v1';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

const formatNumber = (num) => {
  if (typeof num !== 'number' || Number.isNaN(num)) return 'N/D';
  if (num >= 1000) {
    return num.toLocaleString('es-PE', { maximumFractionDigits: 0 });
  }
  if (num >= 10) {
    return num.toLocaleString('es-PE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }
  return num.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

const classifyHydricAlert = (todayDischarge, mean30d, peak3d, baseAlertText = '') => {
  if (todayDischarge == null || mean30d == null || mean30d <= 0) {
    const lower = baseAlertText.toLowerCase();
    if (lower.includes('rojo')) return { nivel: 'Nivel Rojo', severity: 'red', anomalyPct: 0, condition: 'Vigilancia crítica de cuenca' };
    if (lower.includes('naranja')) return { nivel: 'Nivel Naranja', severity: 'orange', anomalyPct: 0, condition: 'Caudal bajo vigilancia' };
    return { nivel: 'Nivel Amarillo', severity: 'yellow', anomalyPct: 0, condition: 'Monitoreo preventivo' };
  }

  const targetVal = Math.max(todayDischarge, peak3d ?? todayDischarge);
  const anomalyPct = ((targetVal - mean30d) / mean30d) * 100;
  const currentDiffPct = ((todayDischarge - mean30d) / mean30d) * 100;

  if (anomalyPct >= 60) {
    return {
      nivel: 'Nivel Rojo',
      severity: 'red',
      anomalyPct,
      condition: `Crecida severa (+${anomalyPct.toFixed(1)}% sobre promedio 30d)`
    };
  }
  if (anomalyPct >= 25) {
    return {
      nivel: 'Nivel Naranja',
      severity: 'orange',
      anomalyPct,
      condition: `Incremento significativo de caudal (+${anomalyPct.toFixed(1)}% vs 30d)`
    };
  }
  if (anomalyPct >= 10) {
    return {
      nivel: 'Nivel Amarillo',
      severity: 'yellow',
      anomalyPct,
      condition: `Tendencia en ascenso (+${anomalyPct.toFixed(1)}% vs 30d)`
    };
  }
  if (currentDiffPct <= -30) {
    return {
      nivel: 'Nivel Amarillo (Estiaje)',
      severity: 'yellow',
      anomalyPct: currentDiffPct,
      condition: `Déficit hídrico / estiaje (${currentDiffPct.toFixed(1)}% vs 30d)`
    };
  }

  // Respect non-discharge structural/contamination critical alerts (e.g. mercury mining)
  if (baseAlertText.toLowerCase().includes('rojo') && baseAlertText.toLowerCase().includes('minería')) {
    return {
      nivel: 'Nivel Rojo',
      severity: 'red',
      anomalyPct,
      condition: `Alerta ambiental crítica • Caudal ${currentDiffPct >= 0 ? '+' : ''}${currentDiffPct.toFixed(1)}% vs 30d`
    };
  }

  return {
    nivel: 'Nivel Verde',
    severity: 'green',
    anomalyPct: currentDiffPct,
    condition: `Caudal dentro de rango normal (${currentDiffPct >= 0 ? '+' : ''}${currentDiffPct.toFixed(1)}% vs 30d)`
  };
};

const severityRank = { red: 4, orange: 3, yellow: 2, green: 1 };

export async function fetchLiveHydricAlerts(forceRefresh = false) {
  const alertPoints = GIS_MAP_POINTS.filter((pt) => pt.layer === 'puntos_criticos');

  if (!forceRefresh) {
    try {
      const cachedRaw = localStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached?.timestamp && Date.now() - cached.timestamp < CACHE_TTL_MS && cached.alerts?.length) {
          return {
            alerts: cached.alerts,
            pointMetrics: cached.pointMetrics || {},
            source: 'live',
            lastUpdated: cached.lastUpdated
          };
        }
      }
    } catch {
      // Ignore invalid localStorage cache
    }
  }

  const lats = alertPoints.map((pt) => pt.coordinates[0].toFixed(4)).join(',');
  const lons = alertPoints.map((pt) => pt.coordinates[1].toFixed(4)).join(',');
  const url = `${GLOFAS_API_URL}?latitude=${lats}&longitude=${lons}&daily=river_discharge,river_discharge_max&past_days=30&forecast_days=3`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const payload = await response.json();
  const seriesList = Array.isArray(payload) ? payload : [payload];

  const now = new Date();
  const formattedTime = now.toLocaleString('es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const pointMetrics = {};
  const generatedAlerts = [];

  alertPoints.forEach((pt, idx) => {
    const item = seriesList[idx];
    const times = item?.daily?.time || [];
    const discharges = item?.daily?.river_discharge || [];
    const maxDischarges = item?.daily?.river_discharge_max || [];

    // Today is index 30 (after past_days=30), or closest valid non-null before forecast end
    const todayIdx = Math.min(30, Math.max(0, times.length - 4));
    const pastValues = discharges
      .slice(0, todayIdx + 1)
      .filter((v) => typeof v === 'number' && !Number.isNaN(v));

    const mean30d = pastValues.length
      ? pastValues.reduce((acc, v) => acc + v, 0) / pastValues.length
      : null;

    const todayDischarge = typeof discharges[todayIdx] === 'number'
      ? discharges[todayIdx]
      : (pastValues.length ? pastValues[pastValues.length - 1] : null);

    const forecastMaxValues = maxDischarges
      .slice(todayIdx)
      .filter((v) => typeof v === 'number' && !Number.isNaN(v));
    const peak3d = forecastMaxValues.length ? Math.max(...forecastMaxValues) : todayDischarge;

    const baseAlertText = `${pt.details?.alerta || ''} ${pt.details?.peligro || ''}`;
    const classification = classifyHydricAlert(todayDischarge, mean30d, peak3d, baseAlertText);

    pointMetrics[pt.id] = {
      caudalActual: todayDischarge != null ? `${formatNumber(todayDischarge)} m³/s` : 'Sin dato satelital',
      promedio30Dias: mean30d != null ? `${formatNumber(mean30d)} m³/s` : 'N/D',
      picoPronostico72h: peak3d != null ? `${formatNumber(peak3d)} m³/s` : 'N/D',
      variacionHidrica: classification.condition,
      alerta: `${classification.nivel} (En vivo)`,
      severity: classification.severity,
      fuenteDatos: 'Copernicus GloFAS • Open-Meteo Flood API',
      actualizado: formattedTime
    };

    generatedAlerts.push({
      id: `live-${pt.id}`,
      pointId: pt.id,
      cuenca: `${pt.name} (${pt.region})`,
      severity: classification.severity,
      type: `${classification.nivel} • Monitoreo GloFAS`,
      caudalActual: pointMetrics[pt.id].caudalActual,
      picoPronostico72h: pointMetrics[pt.id].picoPronostico72h,
      date: formattedTime,
      message: `${classification.condition}. Caudal actual: ${pointMetrics[pt.id].caudalActual} (pico 72h: ${pointMetrics[pt.id].picoPronostico72h}). Riesgo: ${pt.details?.peligro || 'Vigilancia hidrológica'}.`
    });
  });

  // Sort alerts by severity (red -> orange -> yellow -> green), keeping top alerts upfront
  generatedAlerts.sort((a, b) => (severityRank[b.severity] || 0) - (severityRank[a.severity] || 0));

  const finalAlerts = generatedAlerts.length > 0 ? generatedAlerts : REAL_TIME_ALERTS;

  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({
      timestamp: Date.now(),
      lastUpdated: formattedTime,
      alerts: finalAlerts,
      pointMetrics
    }));
  } catch {
    // Ignore storage quota errors
  }

  return {
    alerts: finalAlerts,
    pointMetrics,
    source: 'live',
    lastUpdated: formattedTime
  };
}
