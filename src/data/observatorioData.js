// Observatorio Hídrico Inteligente - Datos Nacionales e Indicadores Geoespaciales
// Base de datos integrada de recursos hídricos (ANA, SENAMHI, MINAM, MIDAGRI)

export const INSTITUTIONAL_INFO = {
  name: 'Observatorio Hídrico Inteligente',
  acronym: 'OHI-PERÚ',
  subtitle: 'Sistema Nacional de Información de Recursos Hídricos y Monitoreo Geoespacial',
  authority: 'Ministerio de Desarrollo Agrario y Riego • Autoridad Nacional del Agua',
  motto: 'Ciencia, datos y tecnología para la seguridad hídrica del Perú',
  lastUpdate: 'Noviembre 2026 • Datos en tiempo real',
  version: 'v3.5 Enterprise GIS'
};

export const HIGHLIGHT_CAROUSEL = [
  {
    id: 'rio-amazonas-nanay',
    title: 'Cuenca Amazónica y Río Nanay',
    location: 'Loreto • Vertiente del Atlántico',
    category: 'Ríos y Cuencas',
    stats: 'Caudal promedio: 185,000 m³/s • 97.7% del agua dulce nacional',
    description: 'La vertiente oriental concentra la mayor riqueza hídrica de la Tierra, sustentando bosques tropicales y el abastecimiento de agua dulce amazónica.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Nanay_River.jpg'
  },
  {
    id: 'embalse-poechos',
    title: 'Represa y Embalse Poechos',
    location: 'Piura • Cuenca Chira-Piura',
    category: 'Embalses Mayores',
    stats: 'Capacidad nominal: 1,000 MMC • Riego de 110,000 ha',
    description: 'Infraestructura hidráulica mayor que regula el agua para valles agrícolas y consumo humano del norte peruano, clave en la gestión de estiaje y avenidas.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/17/Playa_de_Santa_Clara_frente_al_r%C3%ADo_Nanay.jpg'
  },
  {
    id: 'lago-titicaca',
    title: 'Lago Titicaca y Cuenca Endorreica',
    location: 'Puno • Vertiente del Titicaca',
    category: 'Lagos y Humedales',
    stats: 'Superficie: 8,372 km² • Altitud: 3,812 m.s.n.m.',
    description: 'El lago navegable más alto del planeta regula el clima del altiplano y sostiene la vida de más de 1.2 millones de pobladores originarios.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d2/Allpahuayo_Mishana.jpg'
  },
  {
    id: 'glaciares-cordillera-blanca',
    title: 'Glaciares de la Cordillera Blanca',
    location: 'Áncash • Reserva de Biosfera Huascarán',
    category: 'Criosfera y Glaciares',
    stats: 'Superficie actual: 448 km² • 3,044 glaciares inventariados',
    description: 'Las reservas sólidas de agua dulce de los Andes peruanos sufren un retroceso acelerado por el cambio climático, afectando la recarga hídrica en estiaje.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/86/Lago_Moronacocha_cerca_a_la_desembocadura_del_r%C3%ADo_Nanay.jpg'
  }
];

export const NATIONAL_KPIS = [
  {
    id: 'cuencas',
    label: 'Cuencas Hidrográficas',
    value: '159',
    unit: 'unidades',
    trend: '+0%',
    status: 'neutral',
    description: '62 Pacífico, 84 Amazonas, 13 Titicaca'
  },
  {
    id: 'presas',
    label: 'Presas Registradas',
    value: '739',
    unit: 'represas',
    trend: '+4 nuevas',
    status: 'good',
    description: 'Grandes y medianas presas inventariadas'
  },
  {
    id: 'lagunas',
    label: 'Lagunas Inventariadas',
    value: '12,201',
    unit: 'espejos de agua',
    trend: '99.4% mapeadas',
    status: 'good',
    description: 'Inventario Nacional de Lagunas Glaciares'
  },
  {
    id: 'glaciares',
    label: 'Superficie Glaciar',
    value: '1,058',
    unit: 'km²',
    trend: '-53% retroceso 50 años',
    status: 'critical',
    description: 'Monitoreo criosférico INAIGEM'
  },
  {
    id: 'pozos',
    label: 'Pozos Inventariados',
    value: '38,200',
    unit: 'pozos',
    trend: '+1,240 digitalizados',
    status: 'good',
    description: 'Registro de aguas subterráneas'
  },
  {
    id: 'defensas',
    label: 'Defensas Ribereñas',
    value: '482',
    unit: 'km intervenidos',
    trend: '+38 km este año',
    status: 'good',
    description: 'Enrocados y muros contra desbordes'
  },
  {
    id: 'estaciones',
    label: 'Estaciones Telemétricas',
    value: '845',
    unit: 'activas',
    trend: '24/7 satelital',
    status: 'good',
    description: 'Red hidrometeorológica SENAMHI-ANA'
  },
  {
    id: 'derechos',
    label: 'Derechos de Agua (RADA)',
    value: '492,800',
    unit: 'licencias',
    trend: 'Registro Nacional',
    status: 'neutral',
    description: 'Uso agrícola, poblacional e industrial'
  }
];

export const GIS_LAYERS = [
  { id: 'rios', name: 'Ríos Principales y Red Fluvial', icon: 'Waves', count: 120, active: true, color: '#06b6d4' },
  { id: 'lagunas', name: 'Lagunas y Humedales', icon: 'Droplets', count: 48, active: true, color: '#38bdf8' },
  { id: 'acuiferos', name: 'Acuíferos Subterráneos', icon: 'Database', count: 42, active: false, color: '#818cf8' },
  { id: 'embalses', name: 'Embalses y Represas', icon: 'Landmark', count: 32, active: true, color: '#10b981' },
  { id: 'estaciones', name: 'Estaciones Hidrometeorológicas', icon: 'Radio', count: 65, active: true, color: '#f59e0b' },
  { id: 'infraestructura', name: 'Infraestructura Hidráulica (Bocatomas/Canales)', icon: 'Cog', count: 54, active: false, color: '#a855f7' },
  { id: 'pozos', name: 'Pozos y Aguas Subterráneas', icon: 'CircleDot', count: 80, active: false, color: '#ec4899' },
  { id: 'fajas', name: 'Fajas Marginales Delimitadas', icon: 'Ruler', count: 38, active: false, color: '#14b8a6' },
  { id: 'puntos_criticos', name: 'Alertas Hídricas y Puntos Críticos', icon: 'AlertTriangle', count: 18, active: true, color: '#ef4444' },
  { id: 'calidad', name: 'Puntos de Monitoreo Calidad de Agua (ECA)', icon: 'TestTube2', count: 52, active: true, color: '#eab308' }
];

export const GIS_MAP_POINTS = [
  // RÍOS
  {
    id: 'rio-amazonas',
    layer: 'rios',
    name: 'Río Amazonas (Confluencia Nanay)',
    coordinates: [-3.6920, -73.2180],
    region: 'Loreto',
    cuenca: 'Amazonas',
    details: {
      caudal: '185,000 m³/s',
      nivel: 'Normal (114.2 m.s.n.m.)',
      estado: 'Estable',
      calidad: 'Aceptable (ECA Cat. 1)'
    }
  },
  {
    id: 'rio-nanay',
    layer: 'rios',
    name: 'Río Nanay (Bocatoma Sedaloreto)',
    coordinates: [-3.7150, -73.2680],
    region: 'Loreto',
    cuenca: 'Nanay',
    details: {
      caudal: '620 m³/s',
      nivel: 'Alerta Preventiva',
      estado: 'Monitoreo 24/7 por minería ilegal aguas arriba',
      calidad: 'Requiere filtración de sedimentos'
    }
  },
  {
    id: 'rio-rimac',
    layer: 'rios',
    name: 'Río Rímac (Bocatoma La Atarjea)',
    coordinates: [-12.0380, -77.0010],
    region: 'Lima',
    cuenca: 'Rímac',
    details: {
      caudal: '28.5 m³/s',
      nivel: 'Normal para estiaje',
      estado: 'Abastece 10 millones de habitantes',
      calidad: 'Tratamiento intensivo por metales y efluentes'
    }
  },
  {
    id: 'rio-santa',
    layer: 'rios',
    name: 'Río Santa (Bocatoma Chavimochic)',
    coordinates: [-8.6650, -78.4820],
    region: 'La Libertad / Áncash',
    cuenca: 'Santa',
    details: {
      caudal: '85.2 m³/s',
      nivel: 'Regulado por deshielo cordillera',
      estado: 'Operación normal hidroeléctrica y agroexportación',
      calidad: 'Impacto por pasivos mineros en cuenca alta'
    }
  },
  {
    id: 'rio-piura',
    layer: 'rios',
    name: 'Río Piura (Puente Sánchez Cerro)',
    coordinates: [-5.1950, -80.6270],
    region: 'Piura',
    cuenca: 'Piura',
    details: {
      caudal: '42.0 m³/s',
      nivel: 'Bajo (Régimen estacional)',
      estado: 'Vigilancia ante avenidas extraordinarias ENOS',
      calidad: 'Moderada con coliformes en zonas urbanas'
    }
  },

  // EMBALSES
  {
    id: 'embalse-poechos',
    layer: 'embalses',
    name: 'Embalse Poechos (Chira)',
    coordinates: [-4.6710, -80.5280],
    region: 'Piura',
    cuenca: 'Chira',
    details: {
      volumenActual: '385.4 MMC',
      volumenMaximo: '1,000 MMC',
      porcentajeLlenado: '38.5%',
      estado: 'Operativo con control de sedimentos'
    }
  },
  {
    id: 'embalse-gallito-ciego',
    layer: 'embalses',
    name: 'Embalse Gallito Ciego (Jequetepeque)',
    coordinates: [-7.2280, -79.1670],
    region: 'Cajamarca / La Libertad',
    cuenca: 'Jequetepeque',
    details: {
      volumenActual: '320.1 MMC',
      volumenMaximo: '400.4 MMC',
      porcentajeLlenado: '79.9%',
      estado: 'Excelente reserva para campaña agrícola'
    }
  },
  {
    id: 'embalse-tinajones',
    layer: 'embalses',
    name: 'Reservorio Tinajones (Chancay-Lambayeque)',
    coordinates: [-6.6210, -79.3780],
    region: 'Lambayeque',
    cuenca: 'Chancay-Lambayeque',
    details: {
      volumenActual: '195.8 MMC',
      volumenMaximo: '320.0 MMC',
      porcentajeLlenado: '61.2%',
      estado: 'Operación normal'
    }
  },
  {
    id: 'embalse-aguada-blanca',
    layer: 'embalses',
    name: 'Represa Aguada Blanca (Chili)',
    coordinates: [-16.2410, -71.3210],
    region: 'Arequipa',
    cuenca: 'Quilca-Chili',
    details: {
      volumenActual: '28.4 MMC',
      volumenMaximo: '43.0 MMC',
      porcentajeLlenado: '66.0%',
      estado: 'Suministro a Arequipa y Cerro Verde'
    }
  },

  // PUNTOS CRÍTICOS Y ALERTAS HÍDRICAS NACIONALES
  {
    id: 'critico-chica-lurigancho',
    layer: 'puntos_criticos',
    name: 'Quebrada Huaycoloro - Chosica',
    coordinates: [-11.9680, -76.8420],
    region: 'Lima',
    cuenca: 'Rímac',
    details: {
      peligro: 'Huaicos y desbordes recurrentes',
      poblacionExpuesta: '45,000 hab.',
      obras: 'Barreras dinámicas y mallas disipadoras instaladas',
      alerta: 'Nivel Amarillo'
    }
  },
  {
    id: 'critico-santa-eulalia',
    layer: 'puntos_criticos',
    name: 'Confluencia Santa Eulalia - Chosica',
    coordinates: [-11.9150, -76.6780],
    region: 'Lima',
    cuenca: 'Rímac',
    details: {
      peligro: 'Activación de quebradas y flujo de detritos',
      poblacionExpuesta: '32,500 hab.',
      obras: 'Descolmatación y monitoreo radar SENAMHI',
      alerta: 'Nivel Naranja'
    }
  },
  {
    id: 'critico-cura-mori',
    layer: 'puntos_criticos',
    name: 'Cura Mori y Catacaos (Bajo Piura)',
    coordinates: [-5.3180, -80.6620],
    region: 'Piura',
    cuenca: 'Piura',
    details: {
      peligro: 'Desborde e inundación fluvial severa',
      poblacionExpuesta: '62,000 hab.',
      obras: 'Geotubos y reforzamiento de dique izquierdo',
      alerta: 'Nivel Naranja'
    }
  },
  {
    id: 'critico-tambo-grande',
    layer: 'puntos_criticos',
    name: 'Sector Tambogrande - Quebrada San Francisco',
    coordinates: [-4.9320, -80.3450],
    region: 'Piura',
    cuenca: 'Piura',
    details: {
      peligro: 'Crecida súbita por lluvias convectivas',
      poblacionExpuesta: '28,000 hab.',
      obras: 'Sistema de alerta temprana comunitario',
      alerta: 'Nivel Amarillo'
    }
  },
  {
    id: 'critico-alto-nanay',
    layer: 'puntos_criticos',
    name: 'Sector Pucaurco - Alto Nanay',
    coordinates: [-3.4800, -74.1500],
    region: 'Loreto',
    cuenca: 'Nanay',
    details: {
      peligro: 'Minería aluvial ilegal con mercurio y destrucción de ribera',
      poblacionExpuesta: 'Comunidades ribereñas e Iquitos metropolitano',
      obras: 'Interdicciones navales constantes',
      alerta: 'Nivel Rojo'
    }
  },
  {
    id: 'critico-santa-clara-nanay',
    layer: 'puntos_criticos',
    name: 'Santa Clara de Nanay (Pluma de Turbidez)',
    coordinates: [-3.7840, -73.3460],
    region: 'Loreto',
    cuenca: 'Nanay',
    details: {
      peligro: 'Alta turbidez (>140 NTU) y riesgo a captación de agua potable',
      poblacionExpuesta: '480,000 hab. (Iquitos)',
      obras: 'Vigilancia satelital y muestreo diario ECA',
      alerta: 'Nivel Rojo'
    }
  },
  {
    id: 'critico-mazan-amazonas',
    layer: 'puntos_criticos',
    name: 'Eje Mazán - Bajo Amazonas',
    coordinates: [-3.4950, -73.0920],
    region: 'Loreto',
    cuenca: 'Amazonas',
    details: {
      peligro: 'Creciente estacional e inundación de riberas',
      poblacionExpuesta: '19,400 hab.',
      obras: 'Refugios temporales y alerta hidrológica diaria',
      alerta: 'Nivel Naranja'
    }
  },
  {
    id: 'critico-pucallpa-ucayali',
    layer: 'puntos_criticos',
    name: 'Erosión Fluvial Puerto Callao - Río Ucayali',
    coordinates: [-8.3790, -74.5540],
    region: 'Ucayali',
    cuenca: 'Ucayali',
    details: {
      peligro: 'Socavación acelerada de margen izquierda y meandros',
      poblacionExpuesta: '54,000 hab.',
      obras: 'Estudio de defensa ribereña y reubicación preventiva',
      alerta: 'Nivel Naranja'
    }
  },
  {
    id: 'critico-madre-de-dios',
    layer: 'puntos_criticos',
    name: 'Corredor La Pampa - Río Malinowski',
    coordinates: [-12.9350, -70.0680],
    region: 'Madre de Dios',
    cuenca: 'Madre de Dios',
    details: {
      peligro: 'Contaminación severa por mercurio y relaves aluviales',
      poblacionExpuesta: 'Comunidades nativas y ecosistema amazónico',
      obras: 'Monitoreo geoespacial satelital de deforestación hídrica',
      alerta: 'Nivel Rojo'
    }
  },
  {
    id: 'critico-tumbes-pampas',
    layer: 'puntos_criticos',
    name: 'Pampas de Hospital - Río Tumbes',
    coordinates: [-3.6940, -80.4380],
    region: 'Tumbes',
    cuenca: 'Tumbes',
    details: {
      peligro: 'Desborde de cauce y pérdida de hectáreas agrícolas',
      poblacionExpuesta: '36,000 hab.',
      obras: 'Limpieza de cauce y enrocado de puntos vulnerables',
      alerta: 'Nivel Rojo'
    }
  },
  {
    id: 'critico-la-leche',
    layer: 'puntos_criticos',
    name: 'Íllimo y Pacora - Río La Leche',
    coordinates: [-6.4720, -79.8550],
    region: 'Lambayeque',
    cuenca: 'La Leche',
    details: {
      peligro: 'Inundación por ruptura de bordos en zona baja',
      poblacionExpuesta: '24,800 hab.',
      obras: 'Diques de contención y drenaje pluvial',
      alerta: 'Nivel Naranja'
    }
  },
  {
    id: 'critico-huaylas-palcacocha',
    layer: 'puntos_criticos',
    name: 'Laguna Palcacocha - Quebrada Cojup',
    coordinates: [-9.3960, -77.3810],
    region: 'Áncash',
    cuenca: 'Santa',
    details: {
      peligro: 'Riesgo de aluvión glaciar (GLOF) sobre Huaraz',
      poblacionExpuesta: '75,000 hab.',
      obras: 'Sifones de descarga y sistema de alerta temprana INAIGEM',
      alerta: 'Nivel Rojo'
    }
  },
  {
    id: 'critico-moche-trujillo',
    layer: 'puntos_criticos',
    name: 'Quebrada San Idelfonso - Trujillo',
    coordinates: [-8.0620, -78.9950],
    region: 'La Libertad',
    cuenca: 'Moche',
    details: {
      peligro: 'Activación de quebrada con impacto urbano directo',
      poblacionExpuesta: '110,000 hab.',
      obras: 'Diques transversales y canal de derivación',
      alerta: 'Nivel Naranja'
    }
  },
  {
    id: 'critico-mantaro-huancayo',
    layer: 'puntos_criticos',
    name: 'Tramo Pilcomayo - Río Mantaro',
    coordinates: [-12.0490, -75.2440],
    region: 'Junín',
    cuenca: 'Mantaro',
    details: {
      peligro: 'Erosión de faja marginal y descarga de sedimentos',
      poblacionExpuesta: '31,000 hab.',
      obras: 'Hitos de delimitación y gaviones protectores',
      alerta: 'Nivel Amarillo'
    }
  },
  {
    id: 'critico-vilcanota-urubamba',
    layer: 'puntos_criticos',
    name: 'Calca - Río Vilcanota (Valle Sagrado)',
    coordinates: [-13.3210, -71.9560],
    region: 'Cusco',
    cuenca: 'Urubamba',
    details: {
      peligro: 'Crecida estacional y afectación de infraestructura vial',
      poblacionExpuesta: '27,500 hab.',
      obras: 'Enrocado marginal y estación hidrométrica Pisac',
      alerta: 'Nivel Naranja'
    }
  },
  {
    id: 'critico-chili-torrenteras',
    layer: 'puntos_criticos',
    name: 'Torrentera Los Incas - Río Chili',
    coordinates: [-16.4050, -71.5310],
    region: 'Arequipa',
    cuenca: 'Quilca-Chili',
    details: {
      peligro: 'Ingreso de huaicos urbanos en temporada de lluvias',
      poblacionExpuesta: '85,000 hab.',
      obras: 'Limpieza de cauces y compuertas de regulación',
      alerta: 'Nivel Amarillo'
    }
  },
  {
    id: 'critico-ramis-azangaro',
    layer: 'puntos_criticos',
    name: 'Cuenca Río Ramis - Crucero / Azángaro',
    coordinates: [-14.7820, -70.1120],
    region: 'Puno',
    cuenca: 'Titicaca',
    details: {
      peligro: 'Metales pesados y déficit hídrico estacional en altiplano',
      poblacionExpuesta: '42,000 hab.',
      obras: 'Mesas técnicas de remediación y reserva hídrica',
      alerta: 'Nivel Rojo'
    }
  },
  {
    id: 'critico-huallaga-picota',
    layer: 'puntos_criticos',
    name: 'Picota - Río Huallaga Central',
    coordinates: [-6.9190, -76.3320],
    region: 'San Martín',
    cuenca: 'Huallaga',
    details: {
      peligro: 'Desborde fluvial en zona urbana y agrícola ribereña',
      poblacionExpuesta: '18,500 hab.',
      obras: 'Defensa ribereña y alerta telemétrica Charape',
      alerta: 'Nivel Amarillo'
    }
  },

  // CALIDAD DE AGUA
  {
    id: 'calidad-titicaca-coata',
    layer: 'calidad',
    name: 'Estación Río Coata (Desembocadura Titicaca)',
    coordinates: [-15.6200, -69.9600],
    region: 'Puno',
    cuenca: 'Titicaca',
    details: {
      icaPe: '48.2 (Poco Adecuado)',
      parametroCritico: 'DBO5 y Coliformes fecales por aguas residuales de Juliaca',
      cumplimientoECA: 'No cumple ECA Cat. 1',
      monitoreo: 'Semanal por ANA-AAA Titicaca'
    }
  },
  {
    id: 'calidad-mantaro',
    layer: 'calidad',
    name: 'Estación Río Mantaro (La Oroya)',
    coordinates: [-11.5200, -75.9000],
    region: 'Junín',
    cuenca: 'Mantaro',
    details: {
      icaPe: '55.4 (Moderado)',
      parametroCritico: 'Plomo, Arsénico y Sulfatos',
      cumplimientoECA: 'Cumplimiento parcial con recuperación paulatina',
      monitoreo: 'Continuo telemétrico'
    }
  },

  // ESTACIONES HIDROMETEOROLÓGICAS
  {
    id: 'est-charape',
    layer: 'estaciones',
    name: 'Estación Charape (Río Huallaga)',
    coordinates: [-6.4800, -76.3600],
    region: 'San Martín',
    cuenca: 'Huallaga',
    details: {
      tipo: 'Telemétrica Satelital',
      precipitacion24h: '32.4 mm',
      caudalInstantaneo: '1,280 m³/s',
      tendencia: 'Creciente normal'
    }
  },
  {
    id: 'est-chillon',
    layer: 'estaciones',
    name: 'Estación Chosica (Río Chillón)',
    coordinates: [-11.7500, -76.8800],
    region: 'Lima',
    cuenca: 'Chillón',
    details: {
      tipo: 'Convencional + Radar',
      precipitacion24h: '0.0 mm',
      caudalInstantaneo: '4.8 m³/s',
      tendencia: 'Estiaje típico'
    }
  }
];

export const WATER_BALANCE = {
  nacional: {
    disponibilidadTotal: '2,046,000 hm³/año',
    consumoTotal: '24,800 hm³/año',
    porcentajeUtilizado: '1.21%',
    sectores: [
      { name: 'Agrícola / Riego', percentage: 80.4, volume: '19,940 hm³/año', color: '#10b981' },
      { name: 'Poblacional / Saneamiento', percentage: 12.2, volume: '3,025 hm³/año', color: '#06b6d4' },
      { name: 'Industrial / Manufactura', percentage: 5.8, volume: '1,438 hm³/año', color: '#6366f1' },
      { name: 'Minero', percentage: 1.6, volume: '397 hm³/año', color: '#f59e0b' }
    ]
  },
  vertientes: [
    {
      name: 'Vertiente del Atlántico (Amazonas)',
      disponibilidad: '97.7%',
      poblacion: '30.8%',
      estresHidrico: 'Bajo (Abundancia extrema)',
      demanda: '6,450 hm³/año'
    },
    {
      name: 'Vertiente del Pacífico (Costa)',
      disponibilidad: '1.8%',
      poblacion: '65.9%',
      estresHidrico: 'Crítico (Déficit permanente)',
      demanda: '17,200 hm³/año'
    },
    {
      name: 'Vertiente del Titicaca',
      disponibilidad: '0.5%',
      poblacion: '3.3%',
      estresHidrico: 'Moderado (Régimen estacional)',
      demanda: '1,150 hm³/año'
    }
  ]
};

export const REAL_TIME_ALERTS = [
  {
    id: 'alt-1',
    pointId: 'critico-alto-nanay',
    cuenca: 'Cuenca del Río Nanay (Loreto)',
    severity: 'red',
    type: 'Contaminación por Minería Ilegal',
    date: '30 Nov 2026, 16:45',
    message: 'Alerta Roja: Avance de dragas clandestinas en Pucaurco. Turbidez alcanza 145 NTU. Riesgo latente a la captación de agua potable de Iquitos.'
  },
  {
    id: 'alt-2',
    pointId: 'embalse-poechos',
    cuenca: 'Cuenca del Río Chira (Piura)',
    severity: 'orange',
    type: 'Alerta de Llenado de Embalse',
    date: '30 Nov 2026, 14:10',
    message: 'Alerta Naranja: Represa Poechos opera con cota de seguridad tras intensas precipitaciones en cabecera ecuatoriana.'
  },
  {
    id: 'alt-3',
    pointId: 'critico-chica-lurigancho',
    cuenca: 'Cuenca del Río Rímac (Lima)',
    severity: 'yellow',
    type: 'Activación de Quebradas',
    date: '30 Nov 2026, 11:30',
    message: 'Alerta Amarilla: Aviso meteorológico SENAMHI por lluvias moderadas en la sierra de Lima. Posible arrastre de sedimentos en quebrada Huaycoloro.'
  },
  {
    id: 'alt-4',
    pointId: 'critico-huaylas-palcacocha',
    cuenca: 'Laguna Palcacocha (Áncash)',
    severity: 'red',
    type: 'Vigilancia Glaciar Crítica',
    date: '30 Nov 2026, 10:20',
    message: 'Alerta Roja: Incremento de cota en laguna glaciar por deshielo acelerado. Operación continua de sifones y alerta temprana hacia Huaraz.'
  },
  {
    id: 'alt-5',
    pointId: 'critico-tumbes-pampas',
    cuenca: 'Cuenca del Río Tumbes (Tumbes)',
    severity: 'orange',
    type: 'Crecida Súbita de Caudal',
    date: '30 Nov 2026, 09:45',
    message: 'Alerta Naranja: Caudal supera umbral de vigilancia en estación El Tigre tras lluvias en cabecera binacional.'
  },
  {
    id: 'alt-6',
    pointId: 'critico-ramis-azangaro',
    cuenca: 'Cuenca del Río Ramis (Puno)',
    severity: 'red',
    type: 'Alerta de Calidad y Metales',
    date: '30 Nov 2026, 09:15',
    message: 'Alerta Roja: Valores de arsénico y sólidos suspendidos por encima del ECA-Agua en tramo medio de Azángaro.'
  },
  {
    id: 'alt-7',
    pointId: 'embalse-aguada-blanca',
    cuenca: 'Cuenca del Río Chili (Arequipa)',
    severity: 'green',
    type: 'Operación Hidráulica Normal',
    date: '30 Nov 2026, 09:00',
    message: 'Nivel Verde: Sistema regulado del Chili garantiza suministro poblacional y agrario con 66% de volumen de almacenamiento.'
  }
];

export const GOVERNANCE_PROJECTS = [
  {
    id: 'p1',
    category: 'Infraestructura Verde (SbN)',
    title: 'Recuperación de Amunas y Siembra de Agua en Huarochirí',
    location: 'Cuenca Alta del Río Rímac • Lima',
    investment: 'S/ 24.5 Millones',
    beneficiarios: '480,000 hab.',
    progress: 78,
    impact: 'Infiltración de 3.2 millones de m³ de agua al año hacia el acuífero de Lima.'
  },
  {
    id: 'p2',
    category: 'Infraestructura Gris',
    title: 'Defensas Ribereñas y Descolmatación Integral del Río Piura',
    location: 'Piura • Catacaos y Tambogrande',
    investment: 'S/ 186.2 Millones',
    beneficiarios: '220,000 hab.',
    progress: 92,
    impact: 'Protección de 15,000 hectáreas de cultivo y caseríos ante crecidas extraordinarias.'
  },
  {
    id: 'p3',
    category: 'Protección de Cabeceras',
    title: 'Implementación de la Ley N° 31989 en la Cuenca del Río Nanay',
    location: 'Alto Nanay • Loreto',
    investment: 'S/ 18.0 Millones',
    beneficiarios: '520,000 hab.',
    progress: 65,
    impact: 'Blindaje jurídico y vigilancia satelital de la única fuente de agua potable para Iquitos.'
  },
  {
    id: 'p4',
    category: 'Saneamiento y Reúso',
    title: 'Modernización de la PTAR La Chira y Reúso de Aguas Tratadas',
    location: 'Lima Sur',
    investment: 'S/ 115.0 Millones',
    beneficiarios: '2.5 Millones hab.',
    progress: 84,
    impact: 'Reúso de efluentes tratados para riego de 800 ha de parques y áreas verdes metropolitanas.'
  }
];
