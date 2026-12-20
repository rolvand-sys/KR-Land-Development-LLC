import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'kr-land-development-v1',
  updatedAt: '2026-12-20T12:00:00.000Z',
  theme: {
    primaryColor: '#2F5D3A',
    primaryDarkColor: '#23472B',
    accentColor: '#EFE5D1',
    lightGreenColor: '#B7C4AA',
    darkSurfaceColor: '#1F2D21',
    darkCardColor: '#172219',
  },
  business: {
    businessName: 'KR Land Development LLC',
    shortName: 'KR Land Development',
    brandMonogram: 'KR',
    ownerName: 'Kalen Ruth',
    assistantName: 'Avril',
    primaryKeyword: {
      en: 'Land Clearing, Excavation & Site Prep',
      es: 'Limpieza de Terrenos, Excavación y Preparación',
    },
    cityState: 'De Leon Springs, FL',
    serviceArea:
      'De Leon Springs, DeLand, Volusia County, Bunnell, Welaka & Central Florida',
    serviceCities: [
      'De Leon Springs, FL',
      'DeLand, FL',
      'Deltona, FL',
      'Bunnell, FL',
      'Welaka, FL',
      'East Orlando, FL',
    ],
    phone: '(386) 566-1273',
    phoneHref: 'tel:+13865661273',
    email: '',
    operatingHours: {
      en: 'Mon–Sun · Open 24 Hours',
      es: 'Lun–Dom · Abierto 24 Horas',
    },
    googleRating: 4.9,
    googleReviewCount: 0,
    googleRatingLabel: {
      en: '4.9 ★ Top-Rated Local Crew',
      es: '4.9 ★ Calificación Destacada',
    },
    logoUrl: '/assets/aistudio/KR_Development_Logo_296b1898.jpg',
    heroImageUrl: '/assets/kr/hero-bg.jpg',
    assistantAvatarUrl: '/assets/aistudio/Sarah_ad20b330.jpg',
    contractorToolPin: '1234',
    websiteUrl: '',
    facebookUrl: 'https://www.facebook.com/p/KR-Land-Development-100090973509238/',
    instagramUrl: '',
    tiktokUrl: '',
    googleMapsUrl: 'https://share.google/yHvOCwQM8hnreZFTE',
  },
  pricing: {
    minimumMobilizationFee: 950,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, driveway or brush clearing',
        subtitleEs: 'Lote residencial, acceso o limpieza de maleza',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Underbrushing, mulching & homesite clearing',
        subtitleEs: 'Desbroce, trituración y lote residencial',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre clearing, grading or house pad prep',
        subtitleEs: 'Limpieza, nivelación y base de casa en 1 acre',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Rural acreage, access road or pond excavation',
        subtitleEs: 'Finca, camino de acceso o excavación de estanque',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: '12% volume discount · Large tracts & ranches',
        subtitleEs: '12% descuento · Parcelas grandes y ranchos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Underbrushing & Light Scrub',
        labelEs: 'Desbroce y Maleza Ligera',
        descriptionEn: 'Tall weeds, palmetto regrowth, fence lines & light perimeter clearing',
        descriptionEs: 'Pasto alto, palmetto ligero, líneas de cerca y limpieza perimetral',
        fixedRates: {
          '0.25': [950, 1150],
          '0.50': [1150, 1450],
          '1.00': [1550, 1950],
          '2.00': [2800, 3550],
        },
        perAcreRange: [1350, 1750],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Brush, Palmetto & Mulching',
        labelEs: 'Matorral, Palmetto y Trituración',
        descriptionEn: 'Dense underbrush, saplings under 8", selective tree clearing & mulching',
        descriptionEs: 'Maleza densa, árboles menores a 8", limpieza selectiva y trituración',
        fixedRates: {
          '0.25': [1150, 1400],
          '0.50': [1400, 1800],
          '1.00': [2050, 2600],
          '2.00': [3800, 4750],
        },
        perAcreRange: [1800, 2300],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Clearing, Ponds & Site Prep',
        labelEs: 'Desmonte Pesado, Estanques y Obra',
        descriptionEn: 'Thick wooded tracts, stump extraction, excavation, pond shaping & pad grading',
        descriptionEs: 'Terreno boscoso denso, tocones, excavación, estanques y nivelación de base',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1750, 2250],
          '1.00': [2600, 3350],
          '2.00': [4900, 6200],
        },
        perAcreRange: [2350, 3050],
      },
    ],
    addons: [
      {
        id: 'driveway',
        icon: 'shovel',
        price: 650,
        labelEn: 'Access Roads & Asphalt Milling Driveways',
        labelEs: 'Caminos de Acceso y Asfalto Fresado',
        descriptionEn: 'Cut, grade & compact private driveways, millings or base rock lanes',
        descriptionEs: 'Apertura, nivelación y compactación de accesos o grava de asfalto fresado',
      },
      {
        id: 'grading',
        icon: 'truck',
        price: 550,
        labelEn: 'House Pad Grading & Drainage Slope',
        labelEs: 'Nivelación de Base y Pendiente de Drenaje',
        descriptionEn: 'Elevated building pads, fill spreading & culvert/swale drainage prep',
        descriptionEs: 'Bases elevadas para construcción, relleno y zanjas de drenaje',
      },
      {
        id: 'stumps',
        icon: 'disc',
        price: 475,
        labelEn: 'Tree, Shrub & Stump Extraction',
        labelEs: 'Extracción de Árboles, Arbustos y Tocones',
        descriptionEn: 'Dig out stubborn stumps, root balls & brush piles for clean finish work',
        descriptionEs: 'Extracción profunda de tocones, raíces y apilado limpio',
      },
      {
        id: 'pond',
        icon: 'wrench',
        price: 750,
        labelEn: 'Pond Digging & Bank Shaping Prep',
        labelEs: 'Excavación y Perfilado de Estanques',
        descriptionEn: 'Initial retention or scenic pond excavation, slope grading & soil placement',
        descriptionEs: 'Excavación inicial de estanques, taludes nivelados y manejo de tierra',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Est. 2023 · De Leon Springs & Volusia County, FL · (386) 566-1273',
        es: 'Est. 2023 · De Leon Springs y Condado de Volusia, FL · (386) 566-1273',
      },
      licensedLabel: {
        en: 'Est. 2023 · Land Clearing & Site Prep',
        es: 'Est. 2023 · Limpieza de Terrenos y Obra',
      },
      spanishBadge: {
        en: 'Free On-Site Estimates',
        es: 'Presupuestos Gratis en Sitio',
      },
      subheadline: {
        en: 'Dependable land clearing, forestry mulching, underbrushing, pond excavation, house pad grading, and asphalt milling driveways serving De Leon Springs, DeLand, Bunnell, Welaka & Central Florida.',
        es: 'Limpieza profesional de terrenos, trituración forestal, desbroce, excavación de estanques, nivelación de bases y caminos de acceso en De Leon Springs, DeLand, Bunnell, Welaka y Florida Central.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call Now',
        es: 'Llamar Ahora',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Área de Servicio',
      },
      formTitle: {
        en: 'Request a Free Site Evaluation',
        es: 'Solicita Tu Evaluación Gratis',
      },
      formSubtitle: {
        en: 'Tell us about your residential, rural, or commercial property in Volusia County or Central Florida and KR Land Development LLC will follow up promptly.',
        es: 'Cuéntanos sobre tu propiedad residencial, rural o comercial en el condado de Volusia o Florida Central y KR Land Development LLC te responderá pronto.',
      },
    },
    estimator: {
      kicker: {
        en: 'Clear, Upfront Project Pricing',
        es: 'Precios Claros y Transparentes',
      },
      title: {
        en: 'Volusia County Land Clearing & Site Prep Estimator',
        es: 'Calculadora de Desmonte y Preparación de Terrenos',
      },
      subtitle: {
        en: 'Get a ballpark estimate for lot clearing, underbrushing, forestry mulching, grading, or access roads in seconds.',
        es: 'Calcula un estimado preliminar de limpieza de lotes, desbroce, trituración, nivelación o caminos de acceso en segundos.',
      },
      bulkDiscountBadge: {
        en: '5+ Acres Volume Discount',
        es: 'Descuento por Volumen 5+ Acres',
      },
      disclaimer: {
        en: 'Final pricing depends on tree density, stump volume, soil conditions, drainage layout, and site access verified during your free on-site walkthrough.',
        es: 'El precio final depende de la densidad de árboles, tocones, suelo, drenaje y acceso verificados durante tu visita gratuita.',
      },
      lockFormTitle: {
        en: 'Lock In Your Estimate',
        es: 'Fija Tu Estimado',
      },
      lockFormSubtitle: {
        en: 'Save this range so Kalen Ruth and the KR Land Development LLC crew can review your property and confirm scheduling.',
        es: 'Guarda este rango para que Kalen Ruth y el equipo de KR Land Development LLC revisen tu terreno y confirmen disponibilidad.',
      },
    },
    calendar: {
      kicker: {
        en: 'Direct Field Scheduling',
        es: 'Agenda Tu Visita',
      },
      title: {
        en: 'Schedule an On-Site Property Evaluation',
        es: 'Agenda Tu Evaluación en Sitio',
      },
      subtitle: {
        en: 'Pick a convenient arrival window Monday through Sunday and we will walk your land in De Leon Springs, DeLand, or Volusia County one-on-one.',
        es: 'Elige un horario conveniente de lunes a domingo y recorremos tu terreno en De Leon Springs, DeLand o el condado de Volusia.',
      },
    },
    services: {
      kicker: {
        en: 'Turnkey Earthwork & Site Development',
        es: 'Servicios Especializados',
      },
      title: {
        en: 'Land Clearing, Excavation & Site Prep',
        es: 'Limpieza, Excavación y Preparación de Terrenos',
      },
      subtitle: {
        en: 'Complete residential, agricultural, commercial, and municipal solutions across De Leon Springs, Volusia County, and surrounding Central Florida communities.',
        es: 'Soluciones completas residenciales, agrícolas, comerciales y municipales en De Leon Springs, condado de Volusia y Florida Central.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Volusia County Project Showcase',
        es: 'Galería de Proyectos',
      },
      title: {
        en: 'KR Land Development Work & Capabilities',
        es: 'Trabajos y Capacidades en Campo',
      },
      subtitle: {
        en: 'Lot clearing, forestry mulching, pond excavation, house pad grading, asphalt milling driveways, access roads, culvert drainage, and fence-line clearing across Central Florida.',
        es: 'Desmonte de lotes, trituración forestal, excavación de estanques, nivelación de bases, accesos de asfalto fresado, caminos, alcantarillas de drenaje y limpieza de cercas.',
      },
    },
    reviews: {
      kicker: {
        en: '4.9 ★ Top-Rated Local Contractor',
        es: '4.9 ★ Contratista Local Destacado',
      },
      title: {
        en: 'Trusted Across De Leon Springs & Volusia County',
        es: 'La Confianza de Clientes en Florida Central',
      },
      subtitle: {
        en: 'Landowners and homeowners count on KR Land Development LLC for fast turnarounds, clear communication, level finishes, and clean job sites.',
        es: 'Propietarios y constructores confían en KR Land Development LLC por su rapidez, comunicación clara, acabados nivelados y terrenos impecables.',
      },
      leaveReviewNote: {
        en: 'Based in De Leon Springs, FL · View our Google Business Profile or Facebook page.',
        es: 'Ubicados en De Leon Springs, FL · Consulta nuestro Perfil de Google o Facebook.',
      },
    },
    faq: {
      kicker: {
        en: 'Common Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Land Clearing, Excavation & Site Prep FAQ',
        es: 'Preguntas Sobre Limpieza y Excavación',
      },
      subtitle: {
        en: 'Straightforward answers about lot clearing, pond excavation, asphalt milling driveways, scheduling, and service coverage around De Leon Springs.',
        es: 'Respuestas claras sobre desmonte, estanques, accesos de asfalto fresado, programación y cobertura cerca de De Leon Springs.',
      },
    },
    footer: {
      tagline: {
        en: 'KR Land Development LLC (Est. 2023) — Land clearing, forestry mulching, excavation, pond digging, grading, and access roads serving De Leon Springs, DeLand & Volusia County, FL.',
        es: 'KR Land Development LLC (Est. 2023) — Limpieza de terrenos, trituración forestal, excavación, estanques, nivelación y caminos de acceso en De Leon Springs, DeLand y Volusia, FL.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Avril with KR Land Development LLC in De Leon Springs, FL. Ask me for an instant land clearing, mulching, excavation, or driveway estimate, or book a free on-site walkthrough!",
      welcomeEs:
        '¡Hola! Soy Avril de KR Land Development LLC en De Leon Springs, FL. Pregúntame por estimados de desmonte, trituración, excavación o caminos de acceso, o agenda tu visita gratis.',
      extraInstructions:
        'You are Avril, the friendly bilingual Virtual Assistant for KR Land Development LLC (Est. 2023). Owner: Kalen Ruth. Headquarters: 385 Dawson Brown Road (Mailing: P.O. Box 297), De Leon Springs, FL 32130. Phone: (386) 566-1273. Google Business Profile: https://share.google/yHvOCwQM8hnreZFTE. Facebook: https://www.facebook.com/p/KR-Land-Development-100090973509238/. Hours: Open 24 hours / 7 days a week by appointment. Service Area: De Leon Springs, DeLand, Deltona, Volusia County, Bunnell, Welaka & East Orlando / Central Florida. Core Services: Land Clearing & Lot Preparation, Forestry Mulching & Underbrushing, Excavation & Pond Digging, House Pad Grading & Drainage/Culverts, Access Roads & Asphalt Milling Driveways, Tree/Shrub & Stump Removal. Rated ~4.9 stars across contractor platforms (Angi/HomeAdvisor) for fast turnarounds, clear communication, and clean level finishes. Minimum mobilization fee is $950; 5+ acres receive a 12% bulk discount. IMPORTANT CHAT FORMAT: Keep every chat bubble short (1–2 brief sentences) and split replies into 2–3 separate short bubbles using `|||` instead of one long block of text.',
    },
  },
  services: [
    {
      id: 'land-clearing',
      number: '01',
      icon: 'trees',
      titleEn: 'Land Clearing & Lot Clearing',
      titleEs: 'Limpieza de Terrenos y Lotes',
      summaryEn:
        'Full clearing of overgrown residential lots, rural acreage, commercial parcels, and municipal sites across De Leon Springs and Volusia County.',
      summaryEs:
        'Limpieza integral de lotes residenciales, fincas rurales, parcelas comerciales y sitios municipales en De Leon Springs y todo el condado de Volusia.',
      highlightsEn: [
        'Residential homesites, acreage & commercial lots',
        'Selective oak & timber preservation',
        'Clean, build-ready ground turnover',
      ],
      highlightsEs: [
        'Lotes residenciales, fincas y terrenos comerciales',
        'Conservación selectiva de robles y árboles maduros',
        'Entrega limpia y lista para construir',
      ],
    },
    {
      id: 'forestry-mulching',
      number: '02',
      icon: 'wheat',
      titleEn: 'Forestry Mulching & Underbrushing',
      titleEs: 'Trituración Forestal y Desbroce',
      summaryEn:
        'Efficient underbrushing and single-machine forestry mulching to reclaim palmetto, scrub, and saplings into protective ground mulch with zero burn piles.',
      summaryEs:
        'Desbroce eficiente y trituración forestal que transforma palmetto, matorrales y arbustos en mantillo protector del suelo sin quemas ni acarreos.',
      highlightsEn: [
        'Reclaims thick palmetto & undergrowth quickly',
        'Preserves healthy topsoil & stops erosion',
        'Ideal for fence lines, trails & 5+ acre tracts',
      ],
      highlightsEs: [
        'Despeja palmetto y maleza densa con rapidez',
        'Protege la capa vegetal y evita erosión',
        'Ideal para cercas, senderos y parcelas 5+ acres',
      ],
    },
    {
      id: 'excavation-ponds',
      number: '03',
      icon: 'layers',
      titleEn: 'Excavation & Pond Digging',
      titleEs: 'Excavación y Construcción de Estanques',
      summaryEn:
        'Heavy excavation, retention basin digging, and scenic rural pond shaping with clean sloped banks and smart dirt placement on your acreage.',
      summaryEs:
        'Excavación pesada, zanjas de retención y creación de estanques rurales con taludes parejos y distribución inteligente de la tierra.',
      highlightsEn: [
        'Scenic & retention pond excavation',
        'Precision bank sloping & spoil leveling',
        'Stormwater drainage ditches & swales',
      ],
      highlightsEs: [
        'Excavación de estanques decorativos y retención',
        'Perfilado preciso de taludes y nivelación',
        'Zanjas de drenaje y cunetas pluviales',
      ],
    },
    {
      id: 'site-prep-grading',
      number: '04',
      icon: 'shield',
      titleEn: 'Site Prep, House Pads & Grading',
      titleEs: 'Preparación de Obra y Bases de Casa',
      summaryEn:
        'Precision leveling, elevated house pads, barn/shop foundations, and finish grading engineered to drain cleanly in Florida sandy soils.',
      summaryEs:
        'Nivelación precisa, bases elevadas para casas, talleres o graneros y perfilado final diseñado para drenar correctamente en el suelo arenoso de Florida.',
      highlightsEn: [
        'House pads, pole barns & metal building sites',
        'Elevation grading for proper water runoff',
        'Compacted sandy fill & clean bevel edges',
      ],
      highlightsEs: [
        'Bases para casas, graneros y estructuras metálicas',
        'Elevación adecuada para escurrimiento de agua',
        'Relleno compactado y bordes definidos',
      ],
    },
    {
      id: 'access-roads-driveways',
      number: '05',
      icon: 'shovel',
      titleEn: 'Access Roads & Driveways',
      titleEs: 'Caminos de Acceso y Entradas',
      summaryEn:
        'Private rural access roads, culvert crossings, limerock lanes, and compacted asphalt milling driveways built for daily truck and trailer traffic.',
      summaryEs:
        'Apertura de caminos rurales privados, pasos con alcantarilla, carriles de piedra caliza y entradas de asfalto fresado compactado.',
      highlightsEn: [
        'Compacted asphalt milling driveways',
        'Private ranch & acreage access roads',
        'Roadside culvert & drainage swale installs',
      ],
      highlightsEs: [
        'Entradas duraderas de asfalto fresado compactado',
        'Caminos de acceso para ranchos y parcelas',
        'Instalación de alcantarillas y drenaje vial',
      ],
    },
    {
      id: 'tree-stump-removal',
      number: '06',
      icon: 'disc',
      titleEn: 'Tree, Shrub & Stump Removal',
      titleEs: 'Retiro de Árboles, Arbustos y Tocones',
      summaryEn:
        'Targeted removal of unwanted trees, overgrown shrubs, stubborn stumps, and root systems to finish your clearing project cleanly.',
      summaryEs:
        'Remoción puntual de árboles no deseados, arbustos invasivos, tocones y sistemas de raíces para entregar un terreno despejado.',
      highlightsEn: [
        'Root grapple stacking & debris cleanup',
        'Full stump & root-ball extraction',
        'Direct 24/7 dispatch at (386) 566-1273',
      ],
      highlightsEs: [
        'Apilado con garra de raíces y limpieza final',
        'Extracción completa de tocones y raíces',
        'Atención directa 24/7 al (386) 566-1273',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'kr-gallery-1',
      url: '/assets/kr/gallery-01-clearing.jpg',
      titleEn: 'Residential Lot Clearing',
      titleEs: 'Limpieza de Lote Residencial',
      locationEn: 'De Leon Springs, FL',
      locationEs: 'De Leon Springs, FL',
      captionEn:
        'Full clearing of dense scrub and saw palmetto into an open, flat Florida homesite ready for construction layout.',
      captionEs:
        'Desmonte completo de matorral denso y palmetto para entregar un lote residencial plano y listo para obra.',
    },
    {
      id: 'kr-gallery-2',
      url: '/assets/kr/gallery-02-mulching.jpg',
      titleEn: 'Selective Forestry Mulching',
      titleEs: 'Trituración Forestal Selectiva',
      locationEn: 'DeLand, FL',
      locationEs: 'DeLand, FL',
      captionEn:
        'High-output drum mulcher converting thick underbrush beneath mature oaks into erosion-controlling organic mulch.',
      captionEs:
        'Trituradora forestal convirtiendo maleza densa bajo robles maduros en mantillo protector contra la erosión.',
    },
    {
      id: 'kr-gallery-3',
      url: '/assets/kr/gallery-03-pond.jpg',
      titleEn: 'Pond Excavation & Bank Shaping',
      titleEs: 'Excavación y Perfilado de Estanque',
      locationEn: 'Volusia County, FL',
      locationEs: 'Condado de Volusia, FL',
      captionEn:
        'Custom rural pond excavation featuring cleanly sloped earthen embankments and efficient spoil dirt reuse.',
      captionEs:
        'Excavación de estanque rural a medida con taludes perfilados y aprovechamiento óptimo del material extraído.',
    },
    {
      id: 'kr-gallery-4',
      url: '/assets/kr/gallery-04-pad.jpg',
      titleEn: 'Elevated House Pad Grading',
      titleEs: 'Base Elevada para Vivienda',
      locationEn: 'De Leon Springs, FL',
      locationEs: 'De Leon Springs, FL',
      captionEn:
        'Compacted sandy fill house pad staked, leveled, and beveled cleanly to keep rainwater draining away from the slab.',
      captionEs:
        'Base de relleno compactado, replanteada y nivelada con bordes precisos para drenaje pluvial eficiente.',
    },
    {
      id: 'kr-gallery-5',
      url: '/assets/kr/gallery-05-driveway.jpg',
      titleEn: 'Asphalt Milling Driveway',
      titleEs: 'Entrada de Asfalto Fresado',
      locationEn: 'Bunnell, FL',
      locationEs: 'Bunnell, FL',
      captionEn:
        'Smooth, dark-compacted asphalt milling driveway winding neatly beneath Florida live oaks with crisp grassy edges.',
      captionEs:
        'Acceso de asfalto fresado compactado con bordes limpios bajo la sombra de robles maduros.',
    },
    {
      id: 'kr-gallery-6',
      url: '/assets/kr/gallery-06-road.jpg',
      titleEn: 'Rural Acreage Access Road',
      titleEs: 'Camino de Acceso Rural',
      locationEn: 'Welaka, FL',
      locationEs: 'Welaka, FL',
      captionEn:
        'Freshly cut and crowned access lane carved cleanly through pine and oak acreage for dependable vehicle entry.',
      captionEs:
        'Camino de acceso recién abierto y perfilado entre pinos y robles para tránsito vehicular seguro todo el año.',
    },
    {
      id: 'kr-gallery-7',
      url: '/assets/kr/gallery-07-stumps.jpg',
      titleEn: 'Stump & Root Grapple Cleanup',
      titleEs: 'Limpieza de Tocones y Raíces',
      locationEn: 'Deltona, FL',
      locationEs: 'Deltona, FL',
      captionEn:
        'Heavy root grapple stacking extracted stumps and limbs cleanly while raking sandy soil smooth behind.',
      captionEs:
        'Garra de raíces apilando tocones y ramas mientras deja el suelo arenoso rastrillado y parejo.',
    },
    {
      id: 'kr-gallery-8',
      url: '/assets/kr/gallery-08-fence.jpg',
      titleEn: 'Property Boundary & Fence Line',
      titleEs: 'Línea de Propiedad y Cerca',
      locationEn: 'Volusia County, FL',
      locationEs: 'Condado de Volusia, FL',
      captionEn:
        'Overgrown perimeter cleared and mulched straight to install new rural fencing with open visibility.',
      captionEs:
        'Perímetro invadido despejado y triturado en línea recta listo para instalación de cercado.',
    },
    {
      id: 'kr-gallery-9',
      url: '/assets/kr/gallery-09-drainage.jpg',
      titleEn: 'Culvert & Drainage Swale Prep',
      titleEs: 'Alcantarilla y Drenaje Vial',
      locationEn: 'East Orlando, FL',
      locationEs: 'Este de Orlando, FL',
      captionEn:
        'Properly pitched roadside culvert crossing, riprap stabilization, and graded swale connecting to the main road.',
      captionEs:
        'Paso vehicular con alcantarilla instalada, estabilización con piedra y cuneta perfilada hacia la vía principal.',
    },
  ],
  reviews: [
    {
      id: 'rev-deleon-clearing',
      author: 'Volusia County Homeowner',
      location: 'De Leon Springs, FL',
      rating: 5,
      dateEn: 'Verified 5-Star Feedback',
      dateEs: 'Reseña Verificada 5 Estrellas',
      textEn:
        'KR Land Development LLC cleared and leveled our overgrown lot fast and left the ground clean and ready for building. Communication from Kalen was immediate and straightforward.',
      textEs:
        'KR Land Development LLC limpió y niveló nuestro lote rápidamente, dejando el terreno limpio y listo para construir. La comunicación con Kalen fue inmediata y clara.',
    },
    {
      id: 'rev-driveway-millings',
      author: 'DeLand Property Owner',
      location: 'DeLand, FL',
      rating: 5,
      dateEn: 'Verified 5-Star Feedback',
      dateEs: 'Reseña Verificada 5 Estrellas',
      textEn:
        'Outstanding job installing our asphalt milling driveway and shaping the entrance grade. They showed up on time, worked efficiently, and finished ahead of schedule.',
      textEs:
        'Excelente trabajo instalando nuestra entrada de asfalto fresado y nivelando el acceso. Llegaron puntuales, trabajaron con eficiencia y terminaron antes de lo previsto.',
    },
    {
      id: 'rev-pond-excavation',
      author: 'Rural Acreage Client',
      location: 'Volusia County, FL',
      rating: 5,
      dateEn: 'Verified 5-Star Feedback',
      dateEs: 'Reseña Verificada 5 Estrellas',
      textEn:
        'We hired them for excavation and site prep including pond shaping and underbrushing. Every slope is clean, drainage works smoothly, and the pricing felt honest for the quality delivered.',
      textEs:
        'Los contratamos para excavación, perfilado de estanque y desbroce. Cada pendiente quedó impecable, el drenaje fluye bien y el precio fue justo por la calidad recibida.',
    },
    {
      id: 'rev-bunnell-access',
      author: 'Bunnell Landowner',
      location: 'Bunnell, FL',
      rating: 5,
      dateEn: 'Verified 5-Star Feedback',
      dateEs: 'Reseña Verificada 5 Estrellas',
      textEn:
        'Cleared our access road and removed stubborn stumps and shrubs cleanly without damaging the trees we wanted kept. Easy to reach and dependable from start to finish.',
      textEs:
        'Abrieron nuestro camino de acceso y sacaron tocones y arbustos sin dañar los árboles que queríamos conservar. Fáciles de contactar y muy confiables.',
    },
    {
      id: 'rev-welaka-mulching',
      author: 'Welaka Property Owner',
      location: 'Welaka, FL',
      rating: 5,
      dateEn: 'Verified 5-Star Feedback',
      dateEs: 'Reseña Verificada 5 Estrellas',
      textEn:
        'Fast turnaround and very professional crew. Underbrushing opened up our entire wooded tract so we can finally walk the property lines and plan our build.',
      textEs:
        'Entrega rápida y equipo muy profesional. El desbroce despejó toda la parcela arbolada para poder recorrer los linderos y planificar nuestra obra.',
    },
    {
      id: 'rev-east-orlando-pad',
      author: 'Central Florida Builder',
      location: 'East Orlando, FL',
      rating: 5,
      dateEn: 'Verified 5-Star Feedback',
      dateEs: 'Reseña Verificada 5 Estrellas',
      textEn:
        'Clean, level house pad prep and responsive scheduling. KR Land Development LLC is a reliable partner whenever we need heavy land clearing done right.',
      textEs:
        'Base de vivienda limpia, bien nivelada y respuesta rápida al agendar. KR Land Development LLC es un aliado confiable para cualquier preparación de terreno.',
    },
  ],
  faqs: [
    {
      id: 'faq-areas',
      questionEn: 'What areas does KR Land Development LLC serve?',
      questionEs: '¿Qué zonas atiende KR Land Development LLC?',
      answerEn:
        'We are based in De Leon Springs, FL (385 Dawson Brown Road / P.O. Box 297) and serve De Leon Springs, DeLand, Deltona, Volusia County, Bunnell, Welaka, and the East Orlando metro area in Central Florida.',
      answerEs:
        'Estamos ubicados en De Leon Springs, FL (385 Dawson Brown Road / P.O. Box 297) y atendemos De Leon Springs, DeLand, Deltona, condado de Volusia, Bunnell, Welaka y el este de Orlando.',
    },
    {
      id: 'faq-hours',
      questionEn: 'How do I schedule a free on-site estimate?',
      questionEs: '¿Cómo agendo una evaluación gratuita en sitio?',
      answerEn:
        'We are available 7 days a week (Open 24 hours for calls/inquiries by appointment). Pick an arrival window on the live calendar above, chat with Avril, or call (386) 566-1273 directly.',
      answerEs:
        'Atendemos los 7 días de la semana (abierto 24 horas para consultas y citas). Elige un horario en el calendario arriba, habla con Avril o llámanos directo al (386) 566-1273.',
    },
    {
      id: 'faq-services',
      questionEn: 'What earthwork and site-prep services do you handle?',
      questionEs: '¿Qué servicios de excavación y preparación de terrenos ofrecen?',
      answerEn:
        'We handle land and lot clearing, underbrushing, forestry mulching, tree/shrub/stump removal, excavation, pond digging, house pad grading, access roads, culvert drainage, and compacted asphalt milling driveways for residential, commercial, and municipal projects.',
      answerEs:
        'Ofrecemos limpieza de terrenos y lotes, desbroce, trituración forestal, retiro de árboles/arbustos/tocones, excavación, estanques, bases de vivienda, caminos de acceso, alcantarillas y entradas de asfalto fresado.',
    },
    {
      id: 'faq-pricing',
      questionEn: 'How is land clearing and grading priced?',
      questionEs: '¿Cómo se calcula el precio del desmonte o nivelación?',
      answerEn:
        'Pricing depends on acreage, brush and tree density, stump extraction, grading scope, and soil or material needs. Our minimum mobilization fee is $950, and tracts of 5+ acres automatically receive a 12% volume discount. Every quote is confirmed free on-site.',
      answerEs:
        'El costo depende del tamaño del terreno, densidad de vegetación, extracción de tocones, nivelación y materiales necesarios. La movilización mínima es de $950 y las parcelas de 5+ acres obtienen 12% de descuento por volumen.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 950;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 950;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 950;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
