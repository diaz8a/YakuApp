// Datos estructurados del Río Nanay, Loreto, Perú
// Coordenadas, zonas afectadas, parámetros de calidad y soluciones

export const NANAY_IMAGES = [
  {
    id: 'panoramica-nanay',
    title: 'Curso Meándrico del Río Nanay',
    location: 'Cuenca Media del Nanay, Loreto',
    category: 'Ecosistema',
    description: 'El río Nanay es célebre por sus aguas negras ("blackwater"), ricas en taninos y con baja mineralización. Es un ecosistema hipersensible a contaminantes químicos como el mercurio.',
    url: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Nanay_River.jpg',
    credits: 'Wikimedia Commons / CC BY-SA'
  },
  {
    id: 'playa-santaclara',
    title: 'Playa de Santa Clara frente al Río Nanay',
    location: 'Santa Clara de Nanay, San Juan Bautista, Iquitos',
    category: 'Uso Comunitario y Recreativo',
    description: 'Balneario natural muy concurrido por pobladores de Iquitos. Sufre de acumulación periódica de plásticos de un solo uso, colillas y botellas durante temporadas festivas y vaciante.',
    url: 'https://upload.wikimedia.org/wikipedia/commons/1/17/Playa_de_Santa_Clara_frente_al_r%C3%ADo_Nanay.jpg',
    credits: 'Wikimedia Commons / CC BY-SA'
  },
  {
    id: 'puerto-santaclara',
    title: 'Puerto de Santa Clara y Tránsito Fluvial',
    location: 'Santa Clara, Río Nanay',
    category: 'Transporte y Poblaciones',
    description: 'Punto neurálgico de embarque de botes a motor (peke-pekes) hacia las comunidades ribereñas. Los derrames crónicos de gasolina y lubricantes de 2 tiempos afectan la fauna superficial.',
    url: 'https://upload.wikimedia.org/wikipedia/commons/d/d2/Puerto_de_Santa_Clara_en_el_r%C3%ADo_Nanay.jpg',
    credits: 'Wikimedia Commons / CC BY-SA'
  },
  {
    id: 'allpahuayo-mishana',
    title: 'Reserva Nacional Allpahuayo Mishana',
    location: 'Cuenca del Río Nanay, Loreto',
    category: 'Área Natural Protegida',
    description: 'Protege bosques únicos de varillal sobre arena blanca que regulan el caudal hídrico del Nanay. Actualmente amenazada en sus bordes por incursiones de dragas ilegales río arriba.',
    url: 'https://upload.wikimedia.org/wikipedia/commons/d/d2/Allpahuayo_Mishana.jpg',
    credits: 'Wikimedia Commons / SERNANP'
  },
  {
    id: 'desembocadura-moronacocha',
    title: 'Bajo Nanay y Laguna Moronacocha',
    location: 'Punchana / Iquitos',
    category: 'Impacto Urbano',
    description: 'Cercanía a la confluencia con el Amazonas. Alta carga de efluentes domésticos urbanos no tratados procedentes de asentamientos periurbanos de Iquitos.',
    url: 'https://upload.wikimedia.org/wikipedia/commons/8/86/Lago_Moronacocha_cerca_a_la_desembocadura_del_r%C3%ADo_Nanay.jpg',
    credits: 'Wikimedia Commons / Dominio Público'
  },
  {
    id: 'amenaza-dragas',
    title: 'Dragas de Minería Ilegal Fluvial',
    location: 'Alto Nanay (Zona de Operaciones Clandestinas)',
    category: 'Amenaza Crítica',
    description: 'Artefactos flotantes artesanales con motobombas que succionan el lecho del río. Utilizan mercurio metálico para decantar el oro, vertiendo metilmercurio altamente tóxico en la cadena trófica.',
    url: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Garimpo_de_ouro_ilegal_na_Amaz%C3%B4nia_em_Madre_de_Dios%2C_Per%C3%BA.jpg',
    credits: 'Wikimedia Commons / Archivo Documental Amazonía'
  }
];

export const AFFECTED_ZONES = [
  {
    id: 'alto-nanay-pucaurco',
    name: 'Sector Alto Nanay (Pucaurco - Diamante Azul)',
    coordinates: [-3.4800, -74.1500],
    level: 'critical',
    levelLabel: 'Riesgo Crítico',
    pollutant: 'Mercurio y Sedimentos Pesados',
    source: 'Minería ilegal aurífera con dragas mecanizadas',
    impactDesc: 'Foco de mayor concentración de dragas ilegales reportadas por la Fiscalía Ambiental (FEMA). La remoción masiva de lecho fluvial destruye desovaderos de peces y contamina con metilmercurio.',
    mercuryLevel: '0.0084 mg/L (8x superior a ECA)',
    turbidity: '145 NTU (Crítico)',
    ph: '4.8 (Muy ácido)',
    communities: ['Diamante Azul', 'Pucaurco', 'Comunidades Ikitu'],
    status: 'Zona bajo continuos operativos de interdicción por DICAPI y PNP',
    recommendations: 'Prohibición de consumo de peces carnívoros de gran tamaño (zúngaro, fasaco) e intensificación de radares fluviales.'
  },
  {
    id: 'santa-maria-nanay',
    name: 'Distrito Santa María de Nanay',
    coordinates: [-3.9056, -73.6847],
    level: 'high',
    levelLabel: 'Riesgo Alto',
    pollutant: 'Hidrocarburos y Sedimentos en suspensión',
    source: 'Rutas logísticas de abastecimiento de combustible a dragas y deforestación ribereña',
    impactDesc: 'Población cabecera del Alto Nanay. Sufre el paso constante de bidones de diésel para la minería y turbidez elevada en el agua que dificulta el abastecimiento comunal.',
    mercuryLevel: '0.0032 mg/L (3x superior a ECA)',
    turbidity: '88 NTU (Alto)',
    ph: '5.2 (Ácido)',
    communities: ['Santa María de Nanay', 'San José de Samito'],
    status: 'Comités de vigilancia comunal activos con rondas de alerta temprana',
    recommendations: 'Control estricto de venta y transporte de hidrocarburos en el puesto de control fluvial.'
  },
  {
    id: 'reserva-allpahuayo-mishana',
    name: 'Reserva Nacional Allpahuayo Mishana (Cuenca Media)',
    coordinates: [-3.8760, -73.5040],
    level: 'warning',
    levelLabel: 'Alerta Preventiva',
    pollutant: 'Metilmercurio en Bioacumulación',
    source: 'Deriva aguas abajo desde la cuenca alta',
    impactDesc: 'Área protegida de biodiversidad récord mundial. Aunque no hay dragas activas en su núcleo, los peces migratorios y sedimentos arrastran contaminantes tóxicos desde el Alto Nanay.',
    mercuryLevel: '0.0016 mg/L (1.6x superior a ECA)',
    turbidity: '42 NTU (Moderado)',
    ph: '5.4',
    communities: ['Comunidad Indígena Mishana', 'Llanchama'],
    status: 'Guardaparques de SERNANP con monitoreo biométrico continuo',
    recommendations: 'Reforzar patrullaje con lanchas rápidas y apoyo a emprendimientos de ecoturismo no extractivo.'
  },
  {
    id: 'santa-clara-nanay',
    name: 'Balneario y Puerto Santa Clara',
    coordinates: [-3.7650, -73.3280],
    level: 'warning',
    levelLabel: 'Riesgo Moderado',
    pollutant: 'Microplásticos y Residuos Sólidos',
    source: 'Actividad turística no regulada y residuos de bañistas',
    impactDesc: 'En época de playa (julio a noviembre), toneladas de bolsas, envases de tecnopor y latas quedan abandonadas sobre la arena y terminan en el caudal del río con las crecientes.',
    mercuryLevel: '0.0011 mg/L (Límite permisible)',
    turbidity: '35 NTU',
    ph: '5.7',
    communities: ['Santa Clara de Nanay', 'Población flotante de Iquitos'],
    status: 'Campañas esporádicas de recojo de basura por voluntarios',
    recommendations: 'Instalación de contenedores diferenciados, multas por arrojo de plásticos y ordenanza municipal cero tecnopor.'
  },
  {
    id: 'captacion-sedaloreto',
    name: 'Bocatoma de Agua Potable EPS SEDALORETO',
    coordinates: [-3.7150, -73.2680],
    level: 'critical',
    levelLabel: 'Punto Vital en Riesgo',
    pollutant: 'Riesgo de Intrusión de Metales Pesados',
    source: 'Avance aguas abajo de mercurio + descargas ribereñas',
    impactDesc: 'PUNTO CRÍTICO: Aquí se bombea el agua que abastece al 100% de la ciudad de Iquitos (+500,000 personas). Las plantas convencionales de potabilización no eliminan mercurio disuelto si supera niveles críticos.',
    mercuryLevel: '0.0009 mg/L (En alerta de aproximación al límite)',
    turbidity: '28 NTU',
    ph: '6.1',
    communities: ['Iquitos Metropolitano (Punchana, Belén, Maynas, San Juan)'],
    status: 'Monitoreo diario de calidad por laboratorio químico de Sedaloreto y SUNASS',
    recommendations: 'Instalación urgente de analizadores automáticos de metales en línea 24/7 y defensa legal absoluta de la cabecera del río.'
  },
  {
    id: 'bellavista-nanay',
    name: 'Puerto Bellavista Nanay (Desembocadura)',
    coordinates: [-3.6980, -73.2350],
    level: 'high',
    levelLabel: 'Riesgo Alto',
    pollutant: 'Hidrocarburos, Coliformes Fecales y Desechos Urbanos',
    source: 'Embarcadero comercial, puestos gastronómicos y efluentes sin tratar',
    impactDesc: 'El puerto comercial más dinámico hacia los ríos Nanay, Momón y Amazonas. Fugas constantes de combustible de botes, vísceras de pescado y residuos de comidas típicas arrojadas al río.',
    mercuryLevel: '0.0013 mg/L',
    turbidity: '65 NTU (Alto)',
    ph: '6.2',
    communities: ['Sector Bellavista Nanay', 'Comerciantes y boteros'],
    status: 'Puesto de Capitanía de Puerto y fiscalización municipal parcial',
    recommendations: 'Trampas de grasa obligatorias para restaurantes ribereños, muelle ecológico de carga de combustible y recolección diaria de basura.'
  }
];

export const RIVER_COORDINATES = [
  [-3.4200, -74.2500],
  [-3.4800, -74.1500],
  [-3.5800, -74.0200],
  [-3.7200, -73.8800],
  [-3.8500, -73.7500],
  [-3.9056, -73.6847],
  [-3.8900, -73.5900],
  [-3.8760, -73.5040],
  [-3.9620, -73.4320],
  [-3.8400, -73.3800],
  [-3.7650, -73.3280],
  [-3.7150, -73.2680],
  [-3.6980, -73.2350],
  [-3.6920, -73.2180] // Confluencia con el Río Amazonas
];

export const WATER_QUALITY_COMPARISON = [
  {
    parameter: 'Mercurio Total (Hg)',
    unit: 'mg/L',
    limitECA: '0.0010',
    altoNanay: '0.0084',
    cuencaMedia: '0.0016',
    bocatoma: '0.0009',
    bellavista: '0.0013',
    status: 'danger',
    description: 'Genera daño neurológico irreversible y bioacumulación en peces amazónicos.'
  },
  {
    parameter: 'Turbidez',
    unit: 'NTU',
    limitECA: '5.0',
    altoNanay: '145.0',
    cuencaMedia: '42.0',
    bocatoma: '28.0',
    bellavista: '65.0',
    status: 'warning',
    description: 'Producida por la remoción del lecho con dragas; bloquea la luz solar y asfixia la vegetación acuática.'
  },
  {
    parameter: 'pH (Acidez)',
    unit: 'pH',
    limitECA: '6.5 - 8.5',
    altoNanay: '4.8',
    cuencaMedia: '5.4',
    bocatoma: '6.1',
    bellavista: '6.2',
    status: 'normal',
    description: 'El Nanay es naturalmente ácido por taninos, pero la acidez extrema solubiliza más metales pesados.'
  },
  {
    parameter: 'Oxígeno Disuelto (OD)',
    unit: 'mg/L',
    limitECA: '> 5.0',
    altoNanay: '3.9',
    cuencaMedia: '5.8',
    bocatoma: '6.2',
    bellavista: '4.1',
    status: 'warning',
    description: 'En zonas con dragas y aguas residuales decae severamente, provocando muerte masiva de peces.'
  }
];

export const REDUCTION_PILLARS = [
  {
    id: 'ciudadania',
    title: '1. Acción Ciudadana y Consumo Consciente',
    icon: 'Users',
    color: '#06b6d4',
    actions: [
      {
        title: 'Denuncia directa de dragas ilegales',
        detail: 'Reportar avistamientos fluviales de motores de draga o transporte sospechoso de bidones a la FEMA Loreto y Capitanía de Puerto de Iquitos.'
      },
      {
        title: 'Cero plástico en balnearios (Santa Clara y Pampachica)',
        detail: 'Llevar bolsas reutilizables y retornar toda la basura a la ciudad al visitar las playas del Nanay durante época de vaciante.'
      },
      {
        title: 'Consumo informado de pescado',
        detail: 'Priorizar especies herbívoras/omnívoras (boquichico, carachama) en lugar de peces carnívoros de fondo que concentran altas cargas de metilmercurio.'
      }
    ]
  },
  {
    id: 'tecnologia',
    title: '2. Innovación, Monitoreo y Biorremediación',
    icon: 'Cpu',
    color: '#10b981',
    actions: [
      {
        title: 'Sensores IoT en tiempo real',
        detail: 'Instalación de boyas hidrológicas autónomas con detección de turbidez y sondas electroquímicas conectadas vía red satelital antes de la bocatoma.'
      },
      {
        title: 'Vigilancia con drones térmicos',
        detail: 'Detección nocturna del calor emitido por motores de dragas camufladas en caños y meandros ocultos del Alto Nanay.'
      },
      {
        title: 'Biorremediación con flora amazónica',
        detail: 'Implementación de humedales artificiales con Jacinto de Agua (Eichhornia crassipes) capaces de adsorber metales pesados en canales de drenaje.'
      }
    ]
  },
  {
    id: 'gobernanza',
    title: '3. Leyes, Interdicción y Protección Indígena',
    icon: 'ShieldCheck',
    color: '#3b82f6',
    actions: [
      {
        title: 'Defensa de la Ley de Cabecera de Cuenca',
        detail: 'Exigir el cumplimiento de la Ley N° 31989 y la intangibilidad estricta de la cuenca del Nanay ante cualquier solicitud de petitorio minero.'
      },
      {
        title: 'Equipamiento a comités de vigilancia indígena',
        detail: 'Financiar botes a motor, combustible y equipos GPS para las guardias comunales de los pueblos Ikitu y comunidades ribereñas.'
      },
      {
        title: 'Destrucción judicial inmediata de dragas',
        detail: 'Aplicar el Decreto Legislativo 1100 para la dinamitación in situ de motores y balsas auríferas encontradas en el río.'
      }
    ]
  },
  {
    id: 'saneamiento',
    title: '4. Saneamiento Urbano y Puertos Limpios',
    icon: 'Droplets',
    color: '#f59e0b',
    actions: [
      {
        title: 'Tratamiento de efluentes en Bellavista Nanay',
        detail: 'Construcción urgente de una planta de pretratamiento para las aguas residuales comerciales de cevicherías y talleres de motores.'
      },
      {
        title: 'Protocolo de manejo de aceites usados',
        detail: 'Puntos limpios en muelles fluviales para que los motoristas depositen aceites de motor gastados sin arrojarlos al río.'
      },
      {
        title: 'Modernización de la Planta Sedaloreto',
        detail: 'Incorporar etapas avanzadas de carbón activado y coagulación polimérica para blindar la red de agua potable contra picos de metales.'
      }
    ]
  }
];

export const ECO_COMMITMENTS = [
  { id: 'c1', label: 'No arrojar basura ni plásticos al visitar playas del río Nanay (Santa Clara, Santo Tomás)', points: 15 },
  { id: 'c2', label: 'Difundir en mis redes el peligro de la minería ilegal y la importancia del agua potable de Iquitos', points: 15 },
  { id: 'c3', label: 'Participar o apoyar jornadas comunitarias de limpieza en Bellavista Nanay', points: 20 },
  { id: 'c4', label: 'Consumir pescado con criterio de trazabilidad y consultar alertas de mercurio', points: 15 },
  { id: 'c5', label: 'Reportar ante FEMA o Capitanía cualquier actividad de dragas sospechosas', points: 20 },
  { id: 'c6', label: 'Ahorrar agua potable en casa para reducir la sobreexigencia a la cuenca del Nanay', points: 15 }
];

export const EMERGENCY_CONTACTS = [
  {
    entity: 'FEMA Loreto (Fiscalía Ambiental)',
    phone: '(065) 23-4122 / 965 892 110',
    desc: 'Denuncias penales por minería ilegal, dragas y contaminación de recursos hídricos.',
    badge: 'Penal / Interdicción'
  },
  {
    entity: 'Capitanía de Puerto de Iquitos (DICAPI)',
    phone: '(065) 26-6466 / VHF Canal 16',
    desc: 'Patrullaje y decomiso de artefactos fluviales en el río Nanay y Amazonas.',
    badge: 'Marina de Guerra'
  },
  {
    entity: 'SERNANP - Reserva Allpahuayo Mishana',
    phone: '(065) 26-1070',
    desc: 'Protección de flora, fauna y cuenca media del Nanay.',
    badge: 'Área Protegida'
  },
  {
    entity: 'EPS SEDALORETO S.A.',
    phone: '(065) 23-1111 / 965 628 890',
    desc: 'Reportes sobre anomalías en el suministro de agua potable y bocatoma.',
    badge: 'Agua Potable'
  }
];
