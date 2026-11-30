import type { Language } from "@/context/LanguageContext";
import {
  ALL_FAQS,
  ARCHIVE_PROJECTS,
  BEFORE_AFTER_COMPARISON,
  PROCESS_STEPS,
  PROJECTS,
  SERVICE_AREAS,
  SERVICES,
  TESTIMONIALS,
  TRUST_HIGHLIGHTS,
  type BeforeAfterItem,
  type FaqItem,
  type ProjectItem,
  type ServiceAreaItem,
  type ServiceItem,
  type ServiceSlug,
  type TestimonialItem,
} from "@/data/siteData";

export const TRUST_HIGHLIGHTS_ES = [
  {
    label: "Contratista Con Licencia",
    value: "CA LIC #1160042",
    detail: "Contratista General Activo en California",
  },
  {
    label: "Consultas en Sitio",
    value: "ESTIMADOS GRATIS",
    detail: "Alcance por escrito y detallado sin compromiso",
  },
  {
    label: "Equipo Bilingüe",
    value: "Hablamos Español",
    detail: "Inglés y Español desde el estimado hasta la entrega",
  },
  {
    label: "Cobertura en California",
    value: "Fresno, Clovis, Oakhurst y Windsor",
    detail: "Sede en 35671 E Kings Canyon Rd, Dunlap, CA",
  },
] as const;

export const SERVICES_ES_OVERRIDES: Record<
  ServiceSlug,
  Pick<
    ServiceItem,
    | "title"
    | "shortTitle"
    | "projectCategory"
    | "tagline"
    | "summary"
    | "description"
    | "timeline"
    | "deliverables"
    | "idealFor"
    | "processSteps"
    | "faqs"
  >
> = {
  adus: {
    title: "ADUs",
    shortTitle: "ADUs",
    projectCategory: "ADUs",
    tagline:
      "Unidades de Vivienda Accesoria (ADUs) en patio trasero, casas de huéspedes y construcción llave en mano con permisos.",
    summary:
      "ADUs llave en mano y conversiones de garaje diseñadas bajo el código Title 24 de California con conexiones completas de servicios y acabados duraderos.",
    description:
      "Agregue vivienda privada para su familia o ingresos estables por renta en Fresno, Clovis, Windsor o Dunlap con un ADU construido desde la cimentación hasta el acabado final. Sequoia Builders & Remodeled Inc se encarga de losa, estructura, zanjas de agua/drenaje/electricidad, Title 24 y acabados interiores.",
    timeline: "14 – 22 Semanas (Según Lote y Permisos)",
    deliverables: [
      "ADUs independientes y casas de huéspedes (estudio, 1 y 2 recámaras)",
      "ADUs adjuntos y conversiones de garaje con permisos (JADU y estándar)",
      "Cimentación de concreto, estructura sísmica y techo arquitectónico",
      "Conexiones completas de agua, drenaje, gas y subpanel eléctrico",
      "Aislamiento Title 24, ventanas doble vidrio y aire acondicionado mini-split",
      "Cocinas completas, baños con azulejo, lavandería y acabados exteriores",
    ],
    idealFor: [
      "Familias que desean vivienda independiente en el patio para padres o hijos",
      "Propietarios que buscan renta mensual estable en Fresno, Clovis o Windsor",
      "Clientes que prefieren un solo contratista con licencia de principio a fin",
    ],
    processSteps: [
      {
        step: "01",
        title: "Revisión de Lote y Retiros",
        description:
          "Evaluamos acceso del patio, límites de propiedad, capacidad del panel eléctrico y pendientes de drenaje en sitio.",
      },
      {
        step: "02",
        title: "Planos, Title 24 y Permisos",
        description:
          "Coordinamos planos estructurales, cálculos energéticos y trámites de permiso ministerial ADU ante la ciudad o condado.",
      },
      {
        step: "03",
        title: "Cimentación, Zanjas y Estructura",
        description:
          "Instalamos líneas subterráneas, colamos zapatas de concreto, armamos estructura y pasamos inspecciones rough-in.",
      },
      {
        step: "04",
        title: "Acabados y Entrega Final",
        description:
          "Instalamos gabinetes, cubiertas de cuarzo, azulejo, pisos, estuco o siding, e inspección municipal final.",
      },
    ],
    faqs: [
      {
        id: "adu-timeline",
        category: "ADUs & Cabins",
        question: "¿Cuánto tiempo toma construir un ADU con permisos?",
        leadAnswer:
          "La mayoría de los ADUs independientes toman de 6 a 10 semanas en permisos y de 14 a 20 semanas en obra tras aprobarse.",
        details:
          "Las leyes estatales de ADU agilizan los permisos municipales, mientras las zanjas de servicios y acabados definen el calendario exacto.",
      },
      {
        id: "adu-utilities",
        category: "ADUs & Cabins",
        question: "¿Incluyen las conexiones de agua, drenaje y electricidad?",
        leadAnswer:
          "Sí—realizamos excavación, conexiones sanitarias e hidráulicas, actualización de panel eléctrico y pruebas de inspección.",
        details:
          "Cada conexión se verifica con inspector antes de cerrar muros para entregar su unidad lista para habitar.",
      },
    ],
  },
  cabins: {
    title: "Cabañas",
    shortTitle: "Cabañas",
    projectCategory: "Cabins",
    tagline:
      "Cabañas personalizadas de madera y montaña (Oakhurst y sierra), estructura pesada y exteriores de piedra y madera.",
    summary:
      "Cabañas de montaña diseñadas para terrenos inclinados, clima serrano, aislamiento de alta eficiencia, piedra natural, madera y techos inclinados.",
    description:
      "Desde nuestra sede en Dunlap sobre Kings Canyon Rd hasta Oakhurst y toda la Sierra, Sequoia Builders & Remodeled Inc construye cabañas personalizadas desde cero. Diseñamos cimentaciones para pendiente, vigas de madera vista, envolventes térmicas y techos metálicos o arquitectónicos.",
    timeline: "16 – 26 Semanas (Según Terreno y Permisos)",
    deliverables: [
      "Cabañas de montaña diseñadas a medida según vistas y topografía",
      "Cimentaciones escalonadas de concreto y pilotes para laderas",
      "Estructura en madera pesada (post-and-beam) y techos abovedados",
      "Aislamiento térmico alto R, ventanas doble panel y sellado hermético",
      "Fachadas en piedra natural, cedro y revestimiento resistente al fuego (WUI)",
      "Techos inclinados en lámina metálica standing-seam o teja arquitectónica",
    ],
    idealFor: [
      "Propietarios con terrenos en Oakhurst, Dunlap, Bass Lake o Coarsegold",
      "Familias que construyen un refugio serrano con eficiencia energética moderna",
      "Clientes que requieren estructura para carga de nieve y exteriores duraderos",
    ],
    processSteps: [
      {
        step: "01",
        title: "Inspección de Terreno y Acceso",
        description:
          "Evaluamos inclinación del lote, tipo de suelo, fosa séptica o pozo de agua y maniobra de materiales.",
      },
      {
        step: "02",
        title: "Ingeniería y Permisos de Montaña",
        description:
          "Confirmamos cálculos de carga de nieve, materiales WUI resistentes a brasas y aprobación del condado.",
      },
      {
        step: "03",
        title: "Cimentación, Madera y Techo",
        description:
          "Colamos cimentación profunda, levantamos muros y vigas abovedadas, e instalamos techo y fachada sellada.",
      },
      {
        step: "04",
        title: "Interiores en Madera y Entrega",
        description:
          "Completamos aislamiento, plafones de madera, cocina, baños y recorrido final con inspección aprobada.",
      },
    ],
    faqs: [
      {
        id: "cabin-slope",
        category: "ADUs & Cabins",
        question: "¿Construyen cabañas en terrenos inclinados o de montaña?",
        leadAnswer:
          "Sí—diseñamos cimentaciones escalonadas y pilotes de concreto para lotes con pendiente en Oakhurst, Dunlap y la Sierra.",
        details:
          "Un buen drenaje perimetral y anclaje estructural garantizan estabilidad permanente en montaña.",
      },
      {
        id: "cabin-roofing",
        category: "ADUs & Cabins",
        question: "¿Qué techos y fachadas recomiendan para cabañas en California?",
        leadAnswer:
          "Techo metálico standing-seam o teja Clase A combinado con piedra natural, cedro o fibrocemento resistente al fuego.",
        details:
          "Adaptamos cada envolvente a las normas locales de carga de nieve y zonas WUI.",
      },
    ],
  },
  "kitchen-bath-remodels": {
    title: "Remodelaciones de Cocina y Baño",
    shortTitle: "Cocina y Baño",
    projectCategory: "Kitchen & Bath Remodels",
    tagline:
      "Transformaciones arquitectónicas de cocina, gabinetes a medida, islas de cuarzo y baños tipo spa.",
    summary:
      "Remodelaciones integrales de cocina y baño que unen apertura estructural de muros, carpintería a medida, islas de cuarzo y regaderas impermeabilizadas.",
    description:
      "Renueve los espacios más importantes de su hogar con acabados duraderos e ingeniería limpia. Realizamos remoción de muros de carga con vigas estructurales ocultas, gabinetes en roble blanco o laca, islas con cascada de cuarzo, regaderas a nivel de piso con impermeabilización certificada, pisos térmicos e iluminación LED.",
    timeline: "4 – 10 Semanas",
    deliverables: [
      "Renovación completa de cocinas e islas amplias en cuarzo",
      "Remoción de muros estructurales e instalación de vigas ocultas",
      "Gabinetes a la medida con cierre suave y alacenas empotradas",
      "Regaderas caminables con azulejo, membrana impermeable y cancelería",
      "Muebles de baño dobles, tinas exentas y pisos con calefacción",
      "Actualización eléctrica dedicada, tubería PEX/cobre y extracción",
    ],
    idealFor: [
      "Familias que desean abrir cocinas cerradas en Fresno, Clovis o Windsor",
      "Baños principales modernos con regadera de azulejo sin escalón",
      "Hogares que buscan obra limpia, ordenada y con control de polvo",
    ],
    processSteps: [
      {
        step: "01",
        title: "Medición en Casa y Diseño",
        description:
          "Medimos muros, revisamos panel eléctrico y plomería, y definimos distribución y materiales.",
      },
      {
        step: "02",
        title: "Pedido Anticipado de Materiales",
        description:
          "Aseguramos gabinetes, placas de cuarzo, azulejos y válvulas antes de demoler para evitar retrasos.",
      },
      {
        step: "03",
        title: "Demolición Limpia e Instalaciones",
        description:
          "Protegemos pisos y áreas contiguas, actualizamos plomería y electricidad, y probamos impermeabilización.",
      },
      {
        step: "04",
        title: "Acabado de Precisión y Entrega",
        description:
          "Instalamos gabinetes, piedra, azulejo, grifería e iluminación, cerrando con recorrido detallado.",
      },
    ],
    faqs: [
      {
        id: "kitchen-live-in",
        category: "Remodels & Decks",
        question: "¿Podemos seguir viviendo en casa durante la remodelación?",
        leadAnswer:
          "Sí—aislamos el área de trabajo con barreras contra polvo, protegemos pisos y limpiamos al final de cada jornada.",
        details:
          "Avisamos con anticipación cualquier corte breve de agua o luz para mantener la rutina familiar cómoda.",
      },
      {
        id: "shower-waterproofing",
        category: "Remodels & Decks",
        question: "¿Cómo impermeabilizan las regaderas de azulejo?",
        leadAnswer:
          "Cada regadera lleva membrana impermeabilizante continua, pendiente adecuada y prueba de inundación antes de colocar azulejo.",
        details:
          "Una preparación hermética detrás del azulejo evita filtraciones ocultas por décadas.",
      },
    ],
  },
  decks: {
    title: "Decks",
    shortTitle: "Decks",
    projectCategory: "Decks",
    tagline:
      "Decks multinivel de secuoya o compuesto, pérgolas modernas, patios techados y espacios exteriores.",
    summary:
      "Decks arquitectónicos en secuoya, cedro y material compuesto junto con escaleras a medida, pérgolas modernas y techos de patio con aislamiento.",
    description:
      "Amplíe su hogar hacia el exterior con decks de varios niveles, pérgolas de madera pesada y patios techados diseñados para el sol del Valle Central y el terreno serrano. Colamos zapatas profundas de concreto, sellamos los anclajes contra humedad e integramos escaleras, barandales con cable de acero e iluminación.",
    timeline: "2 – 6 Semanas",
    deliverables: [
      "Decks multinivel en secuoya, cedro o compuesto (Trex / TimberTech)",
      "Pérgolas modernas de madera pesada y patios techados con aislamiento",
      "Escaleras exteriores, descansos amplios y barandales con cable",
      "Zapatas de concreto, herrajes estructurales y tapajuntas sellados",
      "Iluminación empotrada en plafón, ventiladores y contactos exteriores",
      "Decks con vista para terrenos inclinados en Oakhurst, Dunlap y Windsor",
    ],
    idealFor: [
      "Patios en Fresno y Clovis que requieren sombra fresca bajo techo aislado",
      "Casas de montaña en Oakhurst y Dunlap con vistas panorámicas",
      "Propietarios que reemplazan decks viejos por madera o compuesto duradero",
    ],
    processSteps: [
      {
        step: "01",
        title: "Estudio de Niveles y Sol",
        description:
          "Medimos pendientes del patio, salidas de puertas, altura del techo y orientación solar de la tarde.",
      },
      {
        step: "02",
        title: "Selección de Material y Permisos",
        description:
          "Elegimos secuoya, cedro o compuesto, perfiles de vigas, barandales y planos para permiso si aplica.",
      },
      {
        step: "03",
        title: "Zapatas, Sellado y Estructura",
        description:
          "Colamos pilotes de concreto, protegemos la fachada con lámina tapajuntas y armamos vigas y viguetas.",
      },
      {
        step: "04",
        title: "Tablado, Barandales y Acabado",
        description:
          "Instalamos tarimas con fijación oculta, escaleras niveladas, luces, ventiladores y sellador protector.",
      },
    ],
    faqs: [
      {
        id: "deck-pergola-permits",
        category: "Remodels & Decks",
        question: "¿Los decks, pérgolas y patios techados requieren permiso?",
        leadAnswer:
          "Patios techados adjuntos, decks elevados de más de 30 pulgadas y pérgolas con cableado eléctrico normalmente requieren permiso, el cual tramitamos por usted.",
        details:
          "Los permisos garantizan zapatas correctas, vigas calculadas y protección contra humedad en su fachada.",
      },
      {
        id: "deck-wood-composite",
        category: "Remodels & Decks",
        question: "¿Trabajan tanto madera natural como deck compuesto?",
        leadAnswer:
          "Sí—construimos en secuoya y cedro natural o en compuesto de bajo mantenimiento resistente a astillas y decoloración.",
        details:
          "Durante la visita gratuita comparamos temperatura al sol, estética y mantenimiento según su patio.",
      },
    ],
  },
  "new-construction": {
    title: "Construcción Nueva",
    shortTitle: "Construcción Nueva",
    projectCategory: "New Construction",
    tagline:
      "Construcción residencial desde cero: cimentación, estructura, techos, exteriores y acabados de lujo.",
    summary:
      "Casas personalizadas desde cero y renovaciones estructurales completas: cimentación, framing sísmico, techos, siding y acabados interiores.",
    description:
      "Ya sea construyendo una residencia unifamiliar desde cero o transformando por completo una casa existente, Sequoia Builders & Remodeled Inc coordina preparación de terreno, cimentación, estructura sísmica, techo arquitectónico, estuco o fibrocemento, instalaciones MEP completas e interiores de lujo hasta la inspección final.",
    timeline: "4 – 12 Meses (Renovación Integral vs. Casa Nueva)",
    deliverables: [
      "Casas unifamiliares desde terreno preparado hasta entrega de llaves",
      "Renovaciones completas, ampliaciones y vigas de acero para planta abierta",
      "Cimentaciones de concreto, muros de contención y estructura sísmica",
      "Techos arquitectónicos, estuco, fibrocemento, piedra y ventanas doble panel",
      "Paneles eléctricos principales, tubería PEX/cobre y clima zonificado",
      "Carpintería interior, cocinas, baños principales e inspecciones finales",
    ],
    idealFor: [
      "Familias construyendo casa propia en Fresno, Clovis, Dunlap o Windsor",
      "Propietarios renovando estructura, techo, fachada e interiores a la vez",
      "Clientes que buscan trato directo con Vicepresidencia durante toda la obra",
    ],
    processSteps: [
      {
        step: "01",
        title: "Revisión Técnica de Lote o Casa",
        description:
          "Evaluamos suelos, servicios, estructura existente (en renovaciones) y planos para alinear presupuesto.",
      },
      {
        step: "02",
        title: "Ingeniería, Permisos y Calendario",
        description:
          "Coordinamos planos sellados, cumplimiento Title 24, permisos municipales y secuencia de obra.",
      },
      {
        step: "03",
        title: "Cimentación, Estructura, Techo e Instalaciones",
        description:
          "Ejecutamos zapatas, estructura sísmica, impermeabilización de techo, fachada e inspecciones MEP.",
      },
      {
        step: "04",
        title: "Interiores de Lujo y Entrega",
        description:
          "Instalamos gabinetes, piedra, pisos, iluminación, molduras y realizamos recorrido final de calidad.",
      },
    ],
    faqs: [
      {
        id: "new-construction-plans",
        category: "ADUs & Cabins",
        question: "¿Pueden construir con nuestros planos o hacer remodelaciones completas?",
        leadAnswer:
          "Sí—construimos casas nuevas con sus planos o con ingenieros aliados, y también ejecutamos renovaciones integrales con techo y fachada.",
        details:
          "Unificar estructura, envolvente exterior e interiores bajo un solo contratista evita retrasos y costos duplicados.",
      },
      {
        id: "new-construction-inspections",
        category: "Estimates & Permits",
        question: "¿Se encargan de todas las inspecciones de ciudad o condado?",
        leadAnswer:
          "Sí—coordinamos cada inspección oficial bajo LIC #1160042, desde acero en cimentación hasta ocupación final.",
        details:
          "Preparamos cada etapa antes de la visita del inspector para mantener un avance fluido.",
      },
    ],
  },
};

const PROJECTS_ES_OVERRIDES: Record<
  string,
  Pick<
    ProjectItem,
    | "title"
    | "sqftOrScale"
    | "duration"
    | "scopeSummary"
    | "challenge"
    | "craftsmanshipSolution"
    | "highlights"
  >
> = {
  "proj-fresno-deck": {
    title: "Pérgola Arquitectónica de Cedro y Deck Compuesto",
    sqftOrScale: "580 Pies² • Pérgola y Deck de Patio",
    duration: "5 Semanas",
    scopeSummary:
      "Deck trasero multinivel en tarima compuesta libre de mantenimiento con pérgola robusta de cedro y Douglas fir, bases metálicas recubiertas en polvo y ventilador exterior.",
    challenge:
      "Mitigar el calor directo del sol de la tarde en el Valle Central sobre ventanales al oeste manteniendo transiciones limpias hacia el jardín.",
    craftsmanshipSolution:
      "Anclamos postes en bases estructurales, armamos escalones en compuesto hacia adoquines y fresamos vigas de cedro muescadas.",
    highlights: ["580 Pies²", "Vigas de Cedro", "Deck Compuesto"],
  },
  "proj-dunlap-cabin": {
    title: "Cabaña de Retiro en Cedro y Piedra en Dunlap",
    sqftOrScale: "1,480 Pies² • 3 Recámaras / 2 Baños",
    duration: "21 Semanas",
    scopeSummary:
      "Cabaña de montaña cerca de nuestra sede en Dunlap con pilares de piedra natural, siding horizontal en cedro, porche con armaduras de madera y techo standing-seam.",
    challenge:
      "Diseñar resistencia estructural contra nieve, protección contra incendios Clase A y eficiencia térmica Title 24 todo el año.",
    craftsmanshipSolution:
      "Armamos vigas Douglas fir sobre bases de piedra, instalamos techo metálico sellado y revestimos en cedro natural.",
    highlights: ["1,480 Pies²", "Piedra y Cedro", "Techo Standing-Seam"],
  },
  "proj-oakhurst-deck": {
    title: "Deck Elevado en Secuoya y Escaleras con Cable en Pine Ridge",
    sqftOrScale: "540 Pies² • Deck Elevado en Ladera",
    duration: "4 Semanas",
    scopeSummary:
      "Deck envolvente en secuoya sobre ladera con escaleras amplias y barandal de cable de acero tensado inoxidable hacia los pinos de la Sierra.",
    challenge:
      "Estabilizar un desnivel pronunciado sobre roca de granito sin obstruir la vista panorámica del bosque.",
    craftsmanshipSolution:
      "Colamos pilotes profundos de concreto con refuerzos diagonales, sellamos el ledger y tensamos cable de acero inoxidable.",
    highlights: ["Pilotes de Concreto", "Escalera en Ladera", "Barandal de Cable"],
  },
  "proj-clovis-adu": {
    title: "ADU Independiente de 750 Pies² en Estuco Fino y Sofito de Madera",
    sqftOrScale: "750 Pies² • 2 Recámaras / 1 Baño",
    duration: "16 Semanas",
    scopeSummary:
      "ADU independiente llave en mano con estuco liso a tres capas, porche con plafón entablillado de cedro, canceles negros mate y patio de concreto terminado.",
    challenge:
      "Acceso lateral angosto y un panel eléctrico antiguo de 100 amperes requerían zanjas precisas y actualización a 200 amperes.",
    craftsmanshipSolution:
      "Colamos una losa compacta bien trazada, instalamos drenaje/agua/electricidad por el perímetro e integramos acabados arquitectónicos modernos acordes a la casa principal.",
    highlights: ["750 Pies²", "Sofito de Cedro", "Cumple Title 24"],
  },
  "proj-windsor-bath": {
    title: "Suite de Baño Spa con Tina Exenta y Doble Lavabo en Sonoma",
    sqftOrScale: "210 Pies² • Baño Principal Tipo Spa",
    duration: "5 Semanas",
    scopeSummary:
      "Suite de baño luminosa con tina exenta escultural, pisos térmicos de porcelanato gran formato, llenadores cromados a muro y tocador con cubierta de cuarzo.",
    challenge:
      "Reubicar tubería de llenado dentro de muro exterior aislado logrando una distribución amplia y serena.",
    craftsmanshipSolution:
      "Construimos muro húmedo aislado para válvulas ocultas, colocamos porcelanato radiante impermeable y cubiertas en cuarzo.",
    highlights: ["Tina Exenta", "Grifería a Muro", "Piso Térmico"],
  },
  "proj-windsor-renovation": {
    title: "Sala y Cocina de Concepto Abierto con Ventanal Interior-Exterior",
    sqftOrScale: "2,650 Pies² • Renovación Integral",
    duration: "18 Semanas",
    scopeSummary:
      "Apertura arquitectónica integrando canceles negros multi-hoja hacia la terraza, chimenea revestida en piedra, muro cálido de madera e isla de cocina.",
    challenge:
      "Librar un claro de 20 pies hacia el patio con tragaluces superiores sin vigas descuelgadas visibles.",
    craftsmanshipSolution:
      "Instalamos vigas de acero empotradas al ras del plafón, difusores lineales ocultos y carpintería fina de piso a techo.",
    highlights: ["Canceles Panorámicos", "Vigas de Acero Ocultas", "Interior-Exterior"],
  },
};

export const BEFORE_AFTER_ES: BeforeAfterItem = {
  ...BEFORE_AFTER_COMPARISON,
  title: "De Losa en Obra y Estructura a Porche Techado en Madera Douglas Fir",
  category: "Decks, Porches Techados y Estructura",
  summary:
    "Deslice la barra o use las flechas del teclado para comparar las cimbras de cimentación, varilla expuesta, muro OSB y vano en obra a la izquierda frente al porche techado terminado en madera Douglas fir con barandales, revestimiento exterior, puertas dobles negras y losa de concreto a la derecha.",
  beforeLabel: "ANTES",
  afterLabel: "DESPUÉS",
  scopeHighlights: [
    "Cimbra de cimentación y varilla de refuerzo",
    "Muro estructural OSB y viga madrina",
    "Techo y cabríos expuestos en Douglas fir",
    "Barandal de madera y acabados completos",
  ],
};

const ARCHIVE_PROJECTS_ES_OVERRIDES: Record<
  string,
  Pick<
    ProjectItem,
    | "title"
    | "sqftOrScale"
    | "duration"
    | "scopeSummary"
    | "challenge"
    | "craftsmanshipSolution"
    | "highlights"
  >
> = {
  "gal-01": {
    title: "Residencia Personalizada con Porche en Armadura de Madera",
    sqftOrScale: "2,820 Pies² • Obra Nueva Personalizada",
    duration: "9 Meses",
    scopeSummary:
      "Residencia simétrica en duela vertical blanca con armaduras curvas en madera Douglas fir, techo metálico negro y doble puerta principal.",
    challenge:
      "Detallar placas estructurales limpias en vigas expuestas orientadas al sol del sur.",
    craftsmanshipSolution:
      "Aplicamos herrajes en negro mate y vestimos plafones de acceso en duela machihembrada.",
    highlights: ["Armaduras Douglas Fir", "Techo Metálico", "Fachada Blanca"],
  },
  "gal-02": {
    title: "ADU en Cedro con Puertas Francesas en Patio Trasero",
    sqftOrScale: "640 Pies² • 1 Recámara / 1 Baño",
    duration: "15 Semanas",
    scopeSummary:
      "ADU independiente con revestimiento en cedro rojo, doble puerta francesa en negro mate, ventanal alto y deck envolvente.",
    challenge:
      "Aprovechar iluminación natural y privacidad dentro de los límites de altura y retiros traseros del lote.",
    craftsmanshipSolution:
      "Combinamos ventanales doble panel de altura completa con fachada en cedro sellado y terraza de acceso.",
    highlights: ["640 Pies²", "Puertas Dobles", "Vidrio Title 24"],
  },
  "gal-03": {
    title: "Porche Frontal Techado en ADU de Siding Horizontal",
    sqftOrScale: "720 Pies² • Casa de Huéspedes",
    duration: "16 Semanas",
    scopeSummary:
      "Porche frontal techado con columnas revestidas en blanco, tejas decorativas y siding horizontal resistente en ADU residencial.",
    challenge:
      "Lograr una entrada techada proporcional a la arquitectura tradicional del vecindario.",
    craftsmanshipSolution:
      "Enmarcamos sofito profundo, molduras en columnas y transiciones limpias entre teja de madera y tablón horizontal.",
    highlights: ["720 Pies²", "Porche Techado", "Moldura Artesanal"],
  },
  "gal-04": {
    title: "Cabaña A-Frame con Techo Standing-Seam entre Pinos",
    sqftOrScale: "1,460 Pies² • 2 Recámaras / 2 Baños",
    duration: "20 Semanas",
    scopeSummary:
      "Cabaña A-frame en la Sierra vestida en panel metálico vertical standing-seam, deck envolvente en madera y terraza superior.",
    challenge:
      "Proteger armaduras expuestas contra acumulación de pino y cargas invernales de nieve.",
    craftsmanshipSolution:
      "Instalamos paneles de fijación oculta sobre membrana impermeable reforzada.",
    highlights: ["1,460 Pies²", "Balcón Superior", "Techo Metálico"],
  },
  "gal-05": {
    title: "Cabaña de Dos Pisos en Cedro y Techo Metálico Negro",
    sqftOrScale: "1,740 Pies² • 3 Recámaras / 2 Baños",
    duration: "23 Semanas",
    scopeSummary:
      "Residencia de montaña de dos niveles con techo metálico standing-seam negro mate, siding en cedro aceitado, balcón con cable y deck.",
    challenge:
      "Integrar pendiente metálica para nieve con una terraza superior protegida del viento.",
    craftsmanshipSolution:
      "Diseñamos aleros en voladizo y plafones en duela de cedro empotrada para ambos niveles.",
    highlights: ["1,740 Pies²", "Techo Standing-Seam", "Deck de Dos Pisos"],
  },
  "gal-06": {
    title: "Cabaña A-Frame en Metal Rojo Carmesí entre Árboles",
    sqftOrScale: "1,180 Pies² • 2 Recámaras / 1 Baño",
    duration: "18 Semanas",
    scopeSummary:
      "Cabaña distintiva con cubierta metálica carmesí, tragaluces en buhardilla, tiro para estufa de leña y cancel corredizo panorámico.",
    challenge:
      "Garantizar sellado hermético en ductos y ventanas inclinadas bajo bosques frondosos.",
    craftsmanshipSolution:
      "Instalamos tapajuntas de alta temperatura, cancelería en aluminio negro y escalones en secuoya.",
    highlights: ["Techo Metálico", "Ventanas en Plafón", "Ducto de Chimenea"],
  },
  "gal-07": {
    title: "Cabaña de Madera y Cristal en Pradera de Montaña",
    sqftOrScale: "1,350 Pies² • 2 Recámaras / 2 Baños",
    duration: "19 Semanas",
    scopeSummary:
      "Refugio A-frame con plataforma continua en cedro, ventanal triangular en tapanco y puertas corredizas hacia la pradera.",
    challenge:
      "Asentar una cimentación limpia de bajo impacto sobre pendiente natural abierta.",
    craftsmanshipSolution:
      "Colamos pilotes ocultos bajo faldón continuo en cedro con cancelería térmica hacia el bosque.",
    highlights: ["Plataforma en Cedro", "Ventanal Triangular", "Doble Vidrio Low-E"],
  },
  "gal-08": {
    title: "Cabaña Alta en Cedro Vertical y Barandal de Cable",
    sqftOrScale: "1,560 Pies² • 3 Recámaras / 2 Baños",
    duration: "21 Semanas",
    scopeSummary:
      "Cabaña en las colinas vestida en cedro vertical selecto, moldura negra, balcón superior con cable de acero y puertas panorámicas.",
    challenge:
      "Maximizar altura interior manteniendo vistas limpias hacia los pinos desde el tapanco.",
    craftsmanshipSolution:
      "Reforzamos tirantes superiores con tensores de acero y barandal delgado en cable inoxidable.",
    highlights: ["Cedro Vertical", "Balcón con Cable", "Muro Corredizo"],
  },
  "gal-09": {
    title: "Entrada de Cabaña en Negro Carbón y Laja Natural",
    sqftOrScale: "1,120 Pies² • 2 Recámaras / 1 Baño",
    duration: "17 Semanas",
    scopeSummary:
      "Cabaña boscosa con siding vertical carbón, plafón de acceso en cedro machihembrado, sendero en piedra laja y escalones amplios.",
    challenge:
      "Brindar contraste arquitectónico resistente a incendios en zona de pinos y piedra firme.",
    craftsmanshipSolution:
      "Instalamos paneles resistentes al fuego WUI combinados con cedro sellado y piedra de granito.",
    highlights: ["Siding WUI", "Sofitos en Cedro", "Sendero en Laja"],
  },
  "gal-10": {
    title: "Cabaña en Dunlap con Patio de Grava y Fogata",
    sqftOrScale: "980 Pies² • Refugio y Patio Exterior",
    duration: "16 Semanas",
    scopeSummary:
      "Cabaña compacta en madera oscura con barandal metálico negro en escalera, patio perimetral en grava y área exterior de fogata.",
    challenge:
      "Integrar pilotes en ladera con zona exterior limpia y resistente al fuego.",
    craftsmanshipSolution:
      "Colamos pilotes de concreto bajo el chasis principal de madera con patio de piedra triturada.",
    highlights: ["980 Pies²", "Patio Defensivo", "Barandal Metálico"],
  },
  "gal-11": {
    title: "Baño Tipo Spa en Porcelanato Carbón Sin Escalón",
    sqftOrScale: "240 Pies² • Baño Principal Tipo Spa",
    duration: "6 Semanas",
    scopeSummary:
      "Regadera caminable sin escalón en porcelanato gris carbón, doble nicho iluminado, cristal sin marco y mueble flotante.",
    challenge:
      "El baño anterior cerrado requería pendiente continua sin bordo y nichos impermeables.",
    craftsmanshipSolution:
      "Rebajamos vigas para drenaje al ras, aplicamos membrana certificada e instalamos cristal templado.",
    highlights: ["Regadera Sin Escalón", "Doble Nicho", "Mueble Flotante"],
  },
  "gal-12": {
    title: "Regadera con Tragaluz Natural, Piedra y Banca en Cedro",
    sqftOrScale: "190 Pies² • Zona Húmeda Tipo Spa",
    duration: "5 Semanas",
    scopeSummary:
      "Regadera amplia con tragaluz superior, acento cerámico tipo madera, muros de piedra, banca corrida en L y grifería bronce.",
    challenge:
      "Convertir un baño oscuro cerrado en zona húmeda luminosa libre de humedad.",
    craftsmanshipSolution:
      "Abrimos pozo de luz natural en techo, sellamos con membrana continua y revestimos la banca integrada.",
    highlights: ["Tragaluz Natural", "Banca Integrada", "Grifería Bronce"],
  },
  "gal-13": {
    title: "Suite de Baño en Cristal sin Marco y Mosaico Chevron",
    sqftOrScale: "210 Pies² • Baño Principal",
    duration: "5 Semanas",
    scopeSummary:
      "Regadera con medio muro y cristal templado sin marco, piso de mosaico, nicho empotrado amplio y piso tipo madera en espiga.",
    challenge:
      "Nivelar el drenaje previo para lograr una transición limpia y amplia en regadera.",
    craftsmanshipSolution:
      "Reforzamos vigas, aplicamos membrana certificada e instalamos azulejo de precisión.",
    highlights: ["Cristal Sin Marco", "Membrana Certificada", "Nicho Empotrado"],
  },
  "gal-14": {
    title: "Baño Moderno Blanco y Madera con Cancel Negro",
    sqftOrScale: "110 Pies² • Baño de Visitas",
    duration: "4 Semanas",
    scopeSummary:
      "Baño arquitectónico compacto con lavabo flotante blanco, ventana con marco negro, muro en tablón cerámico y mampara fija negra.",
    challenge:
      "Maximizar amplitud visual y comodidad dentro de una planta estrecha.",
    craftsmanshipSolution:
      "Instalamos lavabo suspendido y panel fijo minimalista en vidrio templado con marco negro.",
    highlights: ["Marco Negro Mate", "Lavabo Flotante", "Porcelanato Madera"],
  },
  "gal-15": {
    title: "Regadera con Medio Muro de Cristal y Piso de Piedra de Río",
    sqftOrScale: "160 Pies² • Baño Principal",
    duration: "5 Semanas",
    scopeSummary:
      "Regadera caminable vestida en porcelanato lineal gris, medio muro con vidrio superior y piso antiderrapante en piedra de río.",
    challenge:
      "Nivelar drenaje antiguo para ofrecer un charolón amplio y cómodo.",
    craftsmanshipSolution:
      "Aplicamos mortero con pendiente certificada, membrana termosellada y remates ingletados.",
    highlights: ["Piedra de Río", "Porcelanato Lineal", "Medio Muro"],
  },
  "gal-16": {
    title: "Puerta Tipo Herrería Negra y Piso Continuo de Baño",
    sqftOrScale: "130 Pies² • Baño Arquitectónico",
    duration: "4 Semanas",
    scopeSummary:
      "Baño contemporáneo con cancel abatible de cuadrícula negra, porcelanato cálido continuo en piso e inodoro suspendido con tanque oculto.",
    challenge:
      "Alinear cisterna oculta en muro reforzado con el despiece exacto del porcelanato.",
    craftsmanshipSolution:
      "Armamos bastidor doble estructural con repisa superior e instalamos puerta de acero y cristal.",
    highlights: ["Tanque Oculto", "Cancel Cuadrícula", "Piso Continuo"],
  },
  "gal-17": {
    title: "Interior Abovedado en Madera, Tapanco y Chimenea Central",
    sqftOrScale: "1,420 Pies² • Interior Abovedado en Madera",
    duration: "14 Semanas",
    scopeSummary:
      "Acabado interior completo con vigas expuestas, duela continua machihembrada, tapanco superior, chimenea cónica y península de cocina abierta.",
    challenge:
      "Canalizar instalaciones hidráulicas, eléctricas y barandales del tapanco dentro de muros inclinados A-frame.",
    craftsmanshipSolution:
      "Ocultamos conducciones dentro de marcos estructurales y ajustamos cada duela con precisión de carpintería fina.",
    highlights: ["Duela Machihembrada", "Tapanco Superior", "Chimenea Central"],
  },
  "gal-18": {
    title: "Deck Cubierto de Dos Niveles en Madera y Escaleras Centrales",
    sqftOrScale: "640 Pies² • Deck Cubierto de Dos Pisos",
    duration: "5 Semanas",
    scopeSummary:
      "Deck de dos niveles en secuoya y vigas pesadas con armaduras en arco, plafón de duela de madera, escalera central simétrica y barandales negros.",
    challenge:
      "Un porche antiguo de un solo nivel carecía de cubierta ante el clima de montaña.",
    craftsmanshipSolution:
      "Anclamos pilotes profundos de concreto con postes de 6x6 y techo a dos aguas con luz LED.",
    highlights: ["Dos Niveles Techados", "Armaduras en Arco", "Barandal Metálico"],
  },
  "gal-19": {
    title: "Deck Cubierto con Armaduras Rey en Madera y Escaleras",
    sqftOrScale: "480 Pies² • Patio Techado a Dos Aguas",
    duration: "4 Semanas",
    scopeSummary:
      "Deck trasero techado con armaduras pesadas expuestas, placas negras de acero, barandales clásicos en madera y sala exterior.",
    challenge:
      "Brindar sombra profunda sin oscurecer las ventanas de segunda planta.",
    craftsmanshipSolution:
      "Fijamos cargadores estructurales con acabados a juego con la fachada residencial.",
    highlights: ["Armadura Rey", "Placas Negras", "Escaleras Exteriores"],
  },
  "gal-20": {
    title: "Armado de Porche en Madera con Escaleras Envolventes",
    sqftOrScale: "420 Pies² • Estructura de Porche y Gradas",
    duration: "3 Semanas",
    scopeSummary:
      "Porche con poste esquinero estructural y doble armadura rey en madera sobre escalinatas perimetrales hacia jardín de adoquín.",
    challenge:
      "Unir dos techos a dos aguas en poste esquinero con cortes de asiento exactos.",
    craftsmanshipSolution:
      "Armamos doble armadura y huellas ingletadas sobre firme de concreto y adoquín.",
    highlights: ["Doble Armadura", "Escaleras Envolventes", "Base Adoquín"],
  },
  "gal-21": {
    title: "Escalera Exterior Elevada y Barandal de Precisión en Secuoya",
    sqftOrScale: "Acceso Exterior de Segundo Nivel",
    duration: "3 Semanas",
    scopeSummary:
      "Escalera exterior en madera tratada de secuoya con limones estructurales, anclajes galvanizados sobre concreto y barandal a plomo.",
    challenge:
      "Cubrir altura completa de segundo piso sin invadir la circulación del patio inferior.",
    craftsmanshipSolution:
      "Calculamos peraltes exactos bajo código con bases metálicas ancladas al firme de concreto.",
    highlights: ["Limones de Madera", "Bases de Acero", "Barandal a Plomo"],
  },
  "gal-22": {
    title: "Estructura de Vigas y Barandal para Balcón de Segundo Piso",
    sqftOrScale: "360 Pies² • Estructura de Balcón",
    duration: "3 Semanas",
    scopeSummary:
      "Armado de vigas y viguetas expuestas en secuoya con herrajes Simpson y barandal superior sobre patio de estuco residencial.",
    challenge:
      "Anclar viga cargadora a muro existente de estuco evitando filtraciones futuras de lluvia.",
    craftsmanshipSolution:
      "Cortamos estuco para botaguas galvanizado Z-flashing, pernos estructurales y conectores galvanizados.",
    highlights: ["Botaguas Sellado", "Viguetas Pesadas", "Herrajes Simpson"],
  },
  "gal-23": {
    title: "Porche Techado en Madera junto a Chimenea de Ladrillo",
    sqftOrScale: "320 Pies² • Porche Techado y Losa",
    duration: "4 Semanas",
    scopeSummary:
      "Porche cubierto adosado junto a chimenea de tabique con columnas Douglas fir de 6x6, bases elevadas y barandal perimetral en madera.",
    challenge:
      "Sellar la unión de cubierta inclinada contra ladrillo irregular sin riesgo de goteras.",
    craftsmanshipSolution:
      "Ranuamos botaguas metálicos escalonados en junta de mortero y montamos vigas sobre zapatas.",
    highlights: ["Botaguas en Ladrillo", "Postes 6x6", "Vigas Expuestas"],
  },
  "gal-24": {
    title: "Residencia en Estuco y Pérgola Arquitectónica en Clovis",
    sqftOrScale: "2,480 Pies² • Casa Personalizada y Loggia",
    duration: "8 Meses",
    scopeSummary:
      "Residencia de una planta con loggia en arcos de estuco, ventanales amplios y pérgola adosada de sombra filtrada hacia el patio trasero.",
    challenge:
      "Integrar espacios exteriores sombreados reduciendo el golpe solar de la tarde.",
    craftsmanshipSolution:
      "Alineamos molduras, arcos y losas con pérgola estructural adosada.",
    highlights: ["2,480 Pies²", "Loggia en Estuco", "Pérgola Arquitectónica"],
  },
  "gal-25": {
    title: "Armado Estructural de Torreón Radial y Limatesas de Techo",
    sqftOrScale: "3,400 Pies² • Carpintería Estructural Mayor",
    duration: "14 Semanas",
    scopeSummary:
      "Vista estructural ascendente de torreón cónico intersectado con techos a cuatro aguas, tirantes y entablado estructural de contrachapado.",
    challenge:
      "Unir placas circulares superiores con valles rectos cumpliendo cargas sísmicas y de viento.",
    craftsmanshipSolution:
      "Curvamos soleras laminadas en obra y fijamos cada cabrío radial con conectores metálicos.",
    highlights: ["Torreón Cónico", "Contrachapado", "Conectores Sísmicos"],
  },
  "gal-26": {
    title: "Pabellón Exterior con Pilares de Piedra, Chimenea y Asador",
    sqftOrScale: "720 Pies² • Pabellón Exterior Techado",
    duration: "6 Semanas",
    scopeSummary:
      "Pabellón exterior costero con columnas revestidas en piedra, armaduras expuestas en madera Douglas fir, chimenea de mampostería e isla con asador en acero inoxidable.",
    challenge:
      "Brindar resguardo del viento y zona de cocina/convivencia todo el año con líneas ocultas de gas y electricidad.",
    craftsmanshipSolution:
      "Colamos zapatas reforzadas para columnas de piedra, armamos techo a dos aguas en madera sólida e integramos gas, iluminación y electricidad.",
    highlights: ["Pilares en Piedra", "Chimenea e Isla BBQ", "Vigas Expuestas"],
  },
  "gal-27": {
    title: "Armadura Aérea de Torreón Radial y Techos Multi-Agua",
    sqftOrScale: "3,400 Pies² • Estructura Compleja de Techo",
    duration: "14 Semanas",
    scopeSummary:
      "Carpintería estructural vista desde arriba mostrando cabríos radiales del torreón cónico, limatesas compuestas y entablado OSB en residencia a medida.",
    challenge:
      "Unir la geometría cónica del torreón con techos principales bajo estricto cálculo sísmico y eólico costero.",
    craftsmanshipSolution:
      "Cortamos cabríos y vigas de encuentro con doble solera superior y conectores metálicos antes de instalar pizarra.",
    highlights: ["Cabríos Radiales", "Limatesas Compuestas", "Anclaje Sísmico"],
  },
  "gal-28": {
    title: "ADU Independiente Doble Agua con Porche Techado",
    sqftOrScale: "780 Pies² • 2 Recámaras / 1 Baño",
    duration: "16 Semanas",
    scopeSummary:
      "ADU independiente con siding horizontal y tejas de cedro, porche de acceso techado con columna y cubierta arquitectónica Clase A.",
    challenge:
      "Respetar estética tradicional del vecindario con instalaciones completas nuevas y eficiencia energética Title 24.",
    craftsmanshipSolution:
      "Armamos doble fachada a dos aguas sobre cimentación perimetral con porche de acceso cubierto y ventanas doble vidrio.",
    highlights: ["Doble Fachada", "Tejas de Cedro", "Porche Techado"],
  },
};

export const PROCESS_STEPS_ES = [
  {
    number: "01",
    title: "Consulta en Sitio y Estimado Gratis",
    subtitle: "Recorrido Sin Costo • Inglés y Español",
    description:
      "Visitamos su propiedad en Fresno, Clovis, Oakhurst, Windsor, Dunlap o alrededores para evaluar estructura, tomar medidas exactas, escuchar sus ideas y entregar un presupuesto por escrito sin compromiso.",
    deliverables: [
      "Inspección estructural y de accesos en sitio",
      "Estimado Gratis detallado por partidas",
      "Atención directa en Español o Inglés",
    ],
  },
  {
    number: "02",
    title: "Planeación Arquitectónica y Permisos",
    subtitle: "Planos, Ingeniería y Aprobaciones en California",
    description:
      "Antes de iniciar demolición o excavación, alineamos planos arquitectónicos, cumplimiento energético Title 24, cálculo estructural, selección de materiales y permisos municipales.",
    deliverables: [
      "Coordinación de ingeniería y Title 24",
      "Trámites ante ciudad o condado",
      "Calendario claro y confirmación de acabados",
    ],
  },
  {
    number: "03",
    title: "Estructura de Precisión y Acabados",
    subtitle: "Ejecución Estructural y Obra Limpia",
    description:
      "Nuestro equipo con licencia construye desde los cimientos hacia afuera: zapatas, estructura sísmica, impermeabilización, instalaciones MEP, carpintería, piedra y pintura con limpieza diaria.",
    deliverables: [
      "Estructura, plomería y electricidad bajo código",
      "Inspecciones oficiales programadas",
      "Supervisión directa y sitio organizado",
    ],
  },
  {
    number: "04",
    title: "Recorrido Final y Entrega",
    subtitle: "Inspección Detallada y Tranquilidad Total",
    description:
      "Revisamos cada metro cuadrado junto con usted—puertas, gabinetes, iluminación, llaves de agua y exteriores—atendiendo cada detalle antes de la entrega oficial de llaves.",
    deliverables: [
      "Lista de verificación habitación por habitación",
      "Guía de cuidado para madera, piedra y equipos",
      "Respaldo de Licencia CA #1160042",
    ],
  },
] as const;

export const TESTIMONIALS_ES: TestimonialItem[] = [
  {
    id: "test-1",
    homeowner: "Carlos y Elena M.",
    location: "Fresno, CA",
    projectType: "Remodelación de Cocina y Baño",
    quote:
      "Arely y el equipo de Sequoia Builders transformaron nuestra cocina cerrada y baño principal. Poder revisar cada detalle en español e inglés dio total confianza a toda nuestra familia desde el primer día.",
  },
  {
    id: "test-2",
    homeowner: "David R.",
    location: "Clovis, CA",
    projectType: "ADU Independiente en Patio",
    quote:
      "Desde las zanjas de cimentación hasta la inspección final de la ciudad, el equipo mantuvo limpio nuestro patio y cumplió cada fecha. Nuestro ADU luce como parte original de la casa.",
  },
  {
    id: "test-3",
    homeowner: "Sandra y Mark T.",
    location: "Oakhurst, CA",
    projectType: "Cabaña y Deck Elevado",
    quote:
      "Nuestro terreno inclinado en montaña requería cuidado estructural real. Sequoia Builders coló pilotes firmes y construyó un deck de cedro y estructura hecha para durar generaciones.",
  },
  {
    id: "test-4",
    homeowner: "Patricia H.",
    location: "Windsor, CA",
    projectType: "Construcción Nueva y Renovación Total",
    quote:
      "Tener un solo contratista con licencia para techo nuevo, siding, ventanas y remodelación interior nos ahorró meses de estrés. Su presupuesto fue claro y el acabado excepcional.",
  },
];

const SERVICE_AREAS_ES_OVERRIDES: Record<
  string,
  Pick<
    ServiceAreaItem,
    | "region"
    | "headline"
    | "description"
    | "localFocus"
    | "popularProjects"
  >
> = {
  "area-dunlap": {
    region: "Sede Central • Corredor Kings Canyon",
    headline: "Sede en Dunlap — Cabañas, Decks y Remodelación en la Sierra",
    description:
      "Con sede en 35671 E Kings Canyon Rd, Dunlap, CA 93621, Sequoia Builders & Remodeled Inc atiende Dunlap y comunidades vecinas con cabañas de montaña, decks en ladera, ADUs y construcción nueva.",
    localFocus:
      "Ubicados estratégicamente sobre la Carretera 180 para servir tanto la zona serrana como el Valle Central.",
    popularProjects: [
      "Cabañas personalizadas de montaña",
      "Decks elevados y escaleras en madera",
      "ADUs y casas de huéspedes",
      "Techos metálicos y teja arquitectónica",
    ],
  },
  "area-fresno": {
    region: "Valle Central de San Joaquín",
    headline: "Fresno: ADUs, Cocinas y Baños y Patios Techados",
    description:
      "Atendiendo desde Woodward Park, Fig Garden y Sunnyside hasta el centro de Fresno con ADUs con permisos, cocinas de concepto abierto, decks, pérgolas y renovaciones completas.",
    localFocus:
      "Diseñamos para el calor del Valle Central con techos frescos, pérgolas sombreadas y ventanas Title 24.",
    popularProjects: [
      "ADUs independientes y conversiones de garaje",
      "Remoción de muros e islas de cuarzo",
      "Decks, pérgolas y patios techados",
      "Renovaciones integrales y techos",
    ],
  },
  "area-clovis": {
    region: "Este del Condado de Fresno",
    headline: "Clovis: Construcción Nueva, ADUs y Cocinas de Lujo",
    description:
      "Ayudamos a propietarios en Clovis a ampliar su hogar con casas nuevas desde cero, suites de cocina y baño, ADUs familiares y decks con pérgola.",
    localFocus:
      "Proporciones arquitectónicas limpias, acabados aprobados por HOA y gestión ágil de permisos en Clovis.",
    popularProjects: [
      "Construcción de residencias nuevas desde cero",
      "ADUs multifamiliares en patio trasero",
      "Regaderas caminables y cocinas a medida",
      "Decks compuestos y patios cubiertos",
    ],
  },
  "area-oakhurst": {
    region: "Sierra Foothills y Carretera 41",
    headline: "Oakhurst: Cabañas de Montaña, Decks y Construcción Nueva",
    description:
      "Construcción especializada en Oakhurst, Bass Lake y Coarsegold: cabañas en madera pesada, decks con vista panorámica, escaleras y techos resistentes al clima serrano.",
    localFocus:
      "Ingeniería para altura, escurrimiento en pendientes, carga de nieve y materiales resistentes al fuego.",
    popularProjects: [
      "Cabañas personalizadas de madera y piedra",
      "Decks en ladera y escaleras exteriores",
      "Techos metálicos Clase A y arquitectónicos",
      "Remodelación de cocinas y fachadas en cabañas",
    ],
  },
  "area-windsor": {
    region: "Condado de Sonoma y Norte de California",
    headline: "Windsor y North Bay: Remodelaciones, ADUs y Obra Nueva",
    description:
      "Entregamos renovaciones integrales, ADUs para huéspedes o renta, baños tipo spa y decks de secuoya en Windsor y comunidades vecinas del Norte de California.",
    localFocus:
      "Adaptado al estilo arquitectónico de Sonoma, integración interior-exterior y normas sísmicas vigentes.",
    popularProjects: [
      "Renovación total y construcción nueva",
      "Casas de huéspedes y ADUs de renta",
      "Baños tipo spa y cocinas gourmet",
      "Pérgolas de secuoya y decks sociales",
    ],
  },
};

export const FAQS_ES: FaqItem[] = [
  {
    id: "faq-license",
    category: "General & Licensing",
    question: "¿Sequoia Builders & Remodeled Inc cuenta con licencia en California?",
    leadAnswer:
      "Sí—Sequoia Builders & Remodeled Inc es un Contratista General activo en California bajo la licencia CA LIC #1160042.",
    details:
      "Tramitamos permisos municipales y del condado, cumplimos el Código de Construcción de California (CBC) y Title 24, y coordinamos todas las inspecciones.",
  },
  {
    id: "faq-bilingual",
    category: "General & Licensing",
    question: "¿Ofrecen estimados gratis y atención completa en Español?",
    leadAnswer:
      "Sí—Hablamos Español — Estimados Gratis. Tanto la dirección como el equipo de obra brindan presupuestos, contratos y seguimiento diario en Español e Inglés.",
    details:
      "Cada propietario trabaja directamente con personas que comprende y en quienes confía sobre costos, tiempos y acabados.",
  },
  {
    id: "faq-areas-hours",
    category: "General & Licensing",
    question: "¿Dónde están ubicados, cuál es su horario y qué zonas cubren?",
    leadAnswer:
      "Nuestra oficina está en 35671 E Kings Canyon Rd, Dunlap, CA 93621 (Lunes a Viernes, 8:00 AM – 5:00 PM), atendiendo Fresno, Clovis, Oakhurst, Windsor, Dunlap y alrededores.",
    details:
      "Llame al (559) 480-9933 o escriba a sequoiabuilders@icloud.com para agendar su estimado gratis en sitio.",
  },
  {
    id: "faq-estimate-cost",
    category: "Estimates & Permits",
    question: "¿Cómo funciona su proceso de estimado gratis en sitio?",
    leadAnswer:
      "Cada proyecto inicia con una visita gratuita donde inspeccionamos estructura, tomamos medidas, revisamos acabados y entregamos un alcance por escrito sin compromiso.",
    details:
      "Revisar en persona cimentación, panel eléctrico, techo y accesos permite dar precios y plazos reales.",
  },
  {
    id: "faq-permits",
    category: "Estimates & Permits",
    question: "¿Quién se encarga de los planos y permisos de ciudad o condado?",
    leadAnswer:
      "Sequoia Builders coordina solicitudes de permiso, documentación Title 24 e inspecciones, trabajando con sus planos o con nuestros ingenieros aliados.",
    details:
      "Construir con permiso protege su seguridad, seguro de vivienda y plusvalía en todo California.",
  },
  {
    id: "faq-adu-timeline",
    category: "ADUs & Cabins",
    question: "¿Cuánto tarda construir un ADU independiente en el patio?",
    leadAnswer:
      "La construcción de la mayoría de los ADUs toma de 14 a 20 semanas una vez aprobados los permisos, según tamaño, zanjas de servicios y acabados.",
    details:
      "Las conversiones de garaje avanzan más rápido, mientras las cabañas en Oakhurst o Dunlap dependen de topografía.",
  },
  {
    id: "faq-cabin-builds",
    category: "ADUs & Cabins",
    question: "¿Qué incluye su servicio de Cabañas personalizadas desde cero?",
    leadAnswer:
      "Incluye cimentación para ladera, estructura de madera, aislamiento alto R, fachada en piedra o madera, techo metálico o teja e interiores completos.",
    details:
      "Adaptamos la ingeniería a cargas de nieve y normas WUI contra incendios forestales.",
  },
  {
    id: "faq-kitchen-bath-timeline",
    category: "Remodels & Decks",
    question: "¿Cuánto tiempo toma remodelar una cocina o un baño?",
    leadAnswer:
      "Un baño completo suele tomar de 3 a 5 semanas y una cocina completa de 6 a 10 semanas según cambios estructurales y entrega de gabinetes.",
    details:
      "Solicitamos gabinetes, placas de piedra, azulejo y válvulas antes de demoler para no detener su obra.",
  },
  {
    id: "faq-deck-pergola",
    category: "Remodels & Decks",
    question: "¿Sus servicios de Decks incluyen escaleras, pérgolas y patios techados?",
    leadAnswer:
      "Sí—construimos decks multinivel en secuoya y compuesto, escaleras exteriores, pérgolas modernas y patios techados con aislamiento.",
    details:
      "Cada estructura lleva zapatas de concreto, anclajes sellados y transiciones arquitectónicas limpias.",
  },
];

export function getLocalizedSiteData(language: Language) {
  if (language === "en") {
    return {
      trustHighlights: TRUST_HIGHLIGHTS,
      services: SERVICES,
      projects: PROJECTS,
      archiveProjects: ARCHIVE_PROJECTS,
      beforeAfter: BEFORE_AFTER_COMPARISON,
      processSteps: PROCESS_STEPS,
      testimonials: TESTIMONIALS,
      serviceAreas: SERVICE_AREAS,
      faqs: ALL_FAQS,
    };
  }

  return {
    trustHighlights: TRUST_HIGHLIGHTS_ES,
    services: SERVICES.map((service) => ({
      ...service,
      ...SERVICES_ES_OVERRIDES[service.slug],
    })),
    projects: PROJECTS.map((project) => ({
      ...project,
      ...(ARCHIVE_PROJECTS_ES_OVERRIDES[project.id] ??
        PROJECTS_ES_OVERRIDES[project.id] ??
        {}),
    })),
    archiveProjects: ARCHIVE_PROJECTS.map((project) => ({
      ...project,
      ...(ARCHIVE_PROJECTS_ES_OVERRIDES[project.id] ?? {}),
    })),
    beforeAfter: BEFORE_AFTER_ES,
    processSteps: PROCESS_STEPS_ES,
    testimonials: TESTIMONIALS_ES,
    serviceAreas: SERVICE_AREAS.map((area) => ({
      ...area,
      ...(SERVICE_AREAS_ES_OVERRIDES[area.id] ?? {}),
    })),
    faqs: FAQS_ES,
  };
}
