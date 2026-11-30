import type { Language } from "@/context/LanguageContext";
import type { ProjectCategory } from "@/data/siteData";

export const UI_STRINGS = {
  en: {
    nav: {
      home: "Home",
      services: "Services",
      projects: "Projects",
      about: "About",
      process: "Process & FAQ",
      serviceAreas: "Service Areas",
      contact: "Contact",
      cta: "Request Free Estimate",
      viewAllServices: "View All 5 Services",
      topHours: "Dunlap, CA • Mon–Fri: 8 AM – 5 PM",
      callLabel: "Call",
      freeEstimates: "Free Estimate",
    },
    footer: {
      summary:
        "California licensed residential construction specializing in ADUs, Cabins, Kitchen & Bath Remodels, Decks, and New Construction—led by Arely Fernandez (Vice President).",
      servicesTitle: "Our Services",
      exploreAllServices: "Explore All 5 Services",
      companyTitle: "Company & Areas",
      contactTitle: "Contact & Office",
      leaderLabel: "Leadership Contact",
      scheduleBtn: "Schedule Free Estimate",
      rights: "All rights reserved.",
      viewMaps: "Google Maps",
    },
    home: {
      heroTitle:
        "Architectural Craftsmanship Across Central & Northern California.",
      heroSubtitle:
        "builds custom ADUs, Cabins, Kitchen & Bath Remodels, Decks, and Ground-Up New Construction with disciplined structural engineering, bilingual leadership, and tailored finishes across Fresno, Clovis, Oakhurst, Windsor, and Dunlap.",
      heroPrimaryCta: "Request Free Estimate",
      heroCallCta: "Call (559) 480-9933",
      showcaseEyebrow: "Design-Build Portfolio",
      showcaseBtn: "Signature Builds",
      servicesEyebrow: "Core Specialties",
      servicesHeading:
        "ADUs, Cabins, Kitchen & Bath Remodels, Decks & New Construction",
      servicesCompareLink: "Compare All 5 Services",
      explorePrefix: "Explore",
      freeEstimateLink: "Free Estimate →",
      portfolioEyebrow: "Signature Builds",
      portfolioHeading: "California Residential Portfolio & Case Studies",
      portfolioSubheading:
        "Filter by category or open any project card to inspect multiple views, site challenges, and request an estimate for a similar scope.",
      portfolioAllLink: "Full Portfolio & City Filter",
      baEyebrow: "Transformation Spotlight",
      baHeading: "Before & After Remodel Comparison",
      processEyebrow: "Design-Build Methodology",
      processHeading: "4-Step Process & California Permit Transparency",
      processLink: "Explore Detailed Process & FAQ",
      aboutEyebrow: "Structural-First Standards",
      aboutHeading: "Honest Framing, Verified Permits & Clean Finish Work",
      aboutBody:
        "Great architecture relies on disciplined framing and transparent communication. Led by Vice President Arely Fernandez, our team builds every project to California seismic, Title 24, and waterproofing standards.",
      aboutBtn: "About Sequoia Builders",
      areasBtn: "Explore California Service Areas",
      areasEyebrow: "Regional Presence",
      areasHeading: "Serving Fresno, Clovis, Oakhurst, Windsor & Dunlap",
      areasAllLink: "View All Local Guides",
      hqLabel: "Headquarters",
      localProjectsLink: "Local Projects",
      faqEyebrow: "Client Guidance",
      faqHeading: "Licensing, Permits & Project FAQs",
      faqAllLink: "Search Full FAQ Knowledge Base",
      conciergeHeading: "Start Your California Project With Confidence",
      conciergeSubheading:
        "Speak directly with Arely Fernandez (Vice President) or use our 3-step Estimate Concierge to schedule your free on-site walkthrough.",
      directPhoneLabel: "Direct Phone",
      emailsLabel: "Emails",
      hqTitle: "Dunlap Headquarters",
      hoursTitle: "Office Hours",
      viewMapsListing: "View Google Maps Listing",
      getDirections: "Get Directions",
    },
    projects: {
      allLabel: "All",
      allLocationsLabel: "All Locations",
      filterByService: "Filter by Service",
      filterByLocation: "Filter by California Location",
      showing: "Showing",
      completedProject: "completed project",
      completedProjects: "completed projects",
      resetFilters: "Reset Filters",
      noMatchTitle: "No projects match that exact combination yet.",
      noMatchBody:
        "We build all 5 service lines across Fresno, Clovis, Oakhurst, Windsor, and Dunlap—reset filters to explore our full portfolio.",
      showAllBtn: "Show All Projects",
      seeMoreBtn: "See More Projects",
      seeLessBtn: "Show Featured Only",
      moreBuildsSuffix: "More Client Builds",
      viewCaseStudy: "View Case Study",
      photosSuffix: "Photos",
      estimateSimilar: "Estimate Similar",
      caseStudyLabel: "Case Study",
      viewsLabel: "Views",
      completedLabel: "Completed",
      siteChallenge: "Site Challenge",
      solution: "Design-Build Solution",
      scopeHighlights: "Scope Highlights",
      estimateModalBtn: "Estimate a Similar Project",
      exploreServiceBtn: "Explore Service Details",
      pageTitle: "California Projects & Craftsmanship Gallery",
      pageSubtitle:
        "Filter our portfolio by service line or California city, and click any project card to open the multi-view Case Study modal.",
      baEyebrow: "Side-by-Side Comparison",
      baHeading: "Interactive Before & After Transformation",
      ctaTitle: "Inspired by a Project Above?",
      ctaBody:
        "Schedule a free on-site walkthrough in Fresno, Clovis, Oakhurst, Windsor, or Dunlap.",
    },
    beforeAfter: {
      showBefore: "Show Before",
      halfHalf: "50%",
      showAfter: "Show After",
      estimateSimilar: "Estimate Similar",
    },
    estimator: {
      eyebrow: "Interactive Planning Helper",
      title: "Project Scope & Budget Range Estimator",
      badge: "Non-binding planning guide",
      step1: "1. Select Service Line",
      step2: "2. Project Size / Scope Depth",
      step3: "3. Material & Finish Standard",
      typicalLabel: "Typical:",
      permitsTitle:
        "Include Architectural Plans, Title 24 & Permit Coordination",
      permitsSubtitle:
        "Leave checked if you do not already have stamped city/county plans",
      rangeEyebrow: "Estimated California Planning Range",
      durationLabel: "Typical Duration:",
      useInForm: "Use in Estimate Form",
      disclaimer:
        "Final pricing depends on site access, soil/slope conditions, electrical panel capacity, and selected finishes—verified during your free on-site estimate.",
      scales: {
        compact: {
          label: "Focused / Compact",
          desc: "Studio ADU, compact cabin, single-bath, or standard deck scope",
        },
        standard: {
          label: "Standard Residential",
          desc: "1–2 bed ADU, mountain cabin, full kitchen/bath, or covered deck/pergola",
        },
        custom: {
          label: "Expanded / Multi-Zone",
          desc: "Custom new construction, large cabin, structural openings, or multi-room scope",
        },
      },
      finishes: {
        essential: {
          label: "Clean Builder Grade",
          desc: "Durable code-compliant materials, crisp finishes, strong ROI",
        },
        signature: {
          label: "Signature Sequoia",
          desc: "Custom cabinetry, quartz stone, architectural lighting & cedar/composite",
        },
        architectural: {
          label: "Custom Architectural",
          desc: "Heavy timber, steel beams, curbless tile, premium stone & metal roofing",
        },
      },
    },
    form: {
      heading: "Free Estimate Concierge",
      subheading:
        "Complete 3 quick steps for a free on-site consultation. Hablamos Español — Estimados Gratis.",
      step1: "1. Service & City",
      step2: "2. Timeline & Scope",
      step3: "3. Your Contact",
      selectService: "Select Primary Service",
      selectCity: "Select California City / Area",
      otherCa: "Other CA",
      nextStep2: "Continue to Timeline & Scope",
      timelineLabel: "Target Project Timeline",
      timelines: [
        "As Soon As Possible",
        "Within 1–3 Months",
        "3–6 Months (Planning)",
        "6+ Months",
      ],
      languageLabel: "Preferred Consultation Language",
      notesLabel: "Project Scope & Details",
      back: "Back",
      nextStep3: "Continue to Contact Info",
      selectedLabel: "Selected:",
      nameLabel: "Full Name *",
      namePlaceholder: "Your full name",
      phoneLabel: "Phone Number *",
      emailLabel: "Email Address (Optional)",
      submit: "Request Free Estimate",
      errorRequired:
        "Please provide your full name and callback phone number so our team can schedule your free estimate.",
      confirmedEyebrow: "Free Estimate Concierge Confirmed",
      thankYou: "Thank You,",
      confirmedBody:
        "Your free estimate inquiry has been prepared for Arely Fernandez (Vice President) and our team.",
      summaryTitle: "Inquiry Summary",
      serviceSelected: "Service Selected",
      cityTimeline: "City & Timeline",
      callbackPhone: "Callback Phone",
      preferredLang: "Preferred Language",
      scopeNotes: "Scope Notes:",
      newInquiry: "Start New Estimate",
      directLine: "Direct line:",
    },
    servicesPage: {
      heroTitle:
        "ADUs, Cabins, Kitchen & Bath Remodels, Decks & New Construction",
      heroSubtitle:
        "All 5 core construction and remodeling lines coordinated under one California license—including pergolas, covered patios, pitched roofing, siding, and whole-home renovations.",
      typicalRange: "Typical Range:",
      scopeTitle: "Included Scope & Deliverables",
      exploreDetails: "Explore Details",
      requestEstimate: "Request Free Estimate",
      bottomTitle: "Planning Multiple Upgrades Together?",
      bottomBody:
        "Combine kitchen & bath remodels, roofing, exterior siding, decks, or a backyard ADU under one streamlined schedule and license.",
      launchEstimator: "Launch Project Estimator",
    },
    serviceDetail: {
      requestPrefix: "Request Free",
      estimateSuffix: "Estimate",
      scopeEyebrow: "Scope Breakdown",
      scopeHeadingPrefix: "What's Included in Our",
      scopeHeadingSuffix: "Scope",
      idealFor: "Ideal For California Homeowners",
      benchmarkTitle: "Planning Benchmark",
      durationPrefix: "Typical Duration:",
      benchmarkNote:
        "Every property is unique. We provide an exact written scope after a free on-site walkthrough in English or Español.",
      execEyebrow: "Step-by-Step Execution",
      execHeadingPrefix: "How We Deliver",
      recentEyebrow: "Completed Examples",
      recentHeadingPrefix: "Recent",
      recentHeadingSuffix: "Projects",
      allProjectsLink: "All Completed Projects",
      faqEyebrowSuffix: "Answers",
      faqHeading: "Frequently Asked Questions",
      allServicesLabel: "All 5 Business Card Services",
    },
    aboutPage: {
      heroTitle:
        "Built on Accountability, Structural Craft & Clear Communication",
      heroSubtitle:
        "Headquartered in Dunlap, CA, Sequoia Builders & Remodeled Inc serves homeowners across Fresno, Clovis, Oakhurst, Windsor, and neighboring California communities.",
      execLabel: "Executive Leadership",
      execNote: "CA Contractor License #1160042 • 35671 E Kings Canyon Rd, Dunlap, CA",
      whoEyebrow: "Who We Are",
      whoHeading:
        "Personal Oversight Backing Every California Permit & Build",
      whoP1:
        "Homeowners deserve direct accountability from their general contractor. At Sequoia Builders & Remodeled Inc, Vice President Arely Fernandez stays actively involved in consultations, scope clarity, and schedule follow-through from initial walkthrough to final inspection.",
      whoP2:
        "Operating from 35671 E Kings Canyon Rd, Dunlap, CA 93621, our crew builds ADUs, foothill cabins, kitchen & bath remodels, decks, and ground-up homes across Fresno, Clovis, Oakhurst, Windsor, and Dunlap.",
      cardTitle: "Verified Business Card & License Details",
      licenseLabel: "Contractor License",
      leaderLabel: "Leadership Contact",
      phoneLabel: "Direct Phone",
      emailLabel: "Primary Email",
      officeLabel: "Dunlap, CA Office",
      hoursLabel: "Business Hours",
      standardsEyebrow: "Our Standards",
      standardsHeading: "What Sets Sequoia Builders Apart on Site",
      pillars: [
        {
          title: "Structural-First Integrity",
          description:
            "Before cabinetry, tile, or siding goes on, we verify concrete footings, seismic shear framing, ledger flashing, roof underlayment, and plumbing pressure tests.",
        },
        {
          title: "California LIC #1160042 Compliance",
          description:
            "Active California General Building Contractor adhering strictly to California Building Code (CBC), Title 24 energy rules, and city/county inspections.",
        },
        {
          title: "FREE ESTIMATES • Bilingual Support",
          description:
            "Hablamos Español — Estimados Gratis. Proposals, permit milestones, and job-site walkthroughs are delivered clearly in English or Spanish.",
        },
        {
          title: "Clean & Respectful Job Sites",
          description:
            "Occupied-home remodels receive dust containment barriers, floor protection, organized material staging, and end-of-day site cleanup.",
        },
      ],
      bilingualHeading:
        "Transparent Construction & Remodeling in English & Español",
      bilingualBody:
        "Every homeowner deserves to understand every line of their construction contract, permit timeline, and structural inspection—whether you prefer English or Español.",
      bilingualBullets: [
        "Free on-site estimates across Central & NorCal",
        "Written scopes & milestone transparency",
      ],
      scheduleBtn: "Schedule Free Estimate",
    },
    processPage: {
      heroTitle: "Our 4-Step Construction & Remodeling Process",
      heroSubtitle:
        "Predictable construction starts with thorough site inspection, transparent scopes, and disciplined scheduling from day one through final handover.",
      deliverablesLabel: "Key Phase Deliverables",
      faqEyebrow: "Searchable Knowledge Base",
      faqHeading: "Frequently Asked Questions",
      faqSubtitle:
        "Search or filter questions on LIC #1160042, ADU & Cabin permits, bilingual estimates, remodeling timelines, and decks.",
      ctaHeading: "Ready for Step 01: Your Free On-Site Walkthrough?",
      bookBtn: "Book Free Estimate",
    },
    serviceAreasPage: {
      heroTitle:
        "Dunlap, CA Headquarters & Central / Northern California Service Areas",
      heroSubtitle:
        "From our office at 35671 E Kings Canyon Rd, Dunlap, CA 93621, we serve Fresno, Clovis, Oakhurst, Windsor, Dunlap, and neighboring California communities.",
      hqBadge: "(HQ)",
      hqEyebrow: "Google Maps Headquarters",
      localFocusLabel: "Local Construction Focus",
      popularProjectsLabel: "Popular Local Projects",
      nearbyLabel: "Neighboring Communities Served",
      estimateIn: "Free Estimate in",
      browseProjects: "Browse Projects",
      bottomEyebrow: "Central & Northern California",
      bottomHeading:
        "Outside Fresno, Clovis, Oakhurst, Windsor, or Dunlap?",
      bottomBody:
        "We regularly build ADUs, Cabins, Kitchen & Bath Remodels, Decks, and New Construction in neighboring Central Valley, Sierra foothill, and North Bay towns.",
      checkAddressBtn: "Check Your Address Online",
    },
    contactPage: {
      heroTitle: "Free On-Site Estimates & Project Scope Estimator",
      heroSubtitle:
        "Contact Arely Fernandez (Vice President) and the Sequoia Builders & Remodeled Inc team for ADUs, Cabins, Kitchen & Bath Remodels, Decks, and New Construction.",
      phoneTitle: "Phone (Click to Call)",
      phoneSub: "FREE ESTIMATES • English & Español",
      emailsTitle: "Official Emails",
      leaderTitle: "Leadership & License",
      hoursTitle: "Business Hours",
      mapsEyebrow: "Official Google Maps Listing",
      serviceAreasLabel: "Service Areas:",
    },
    faq: {
      searchPlaceholder:
        "Search questions (e.g., ADU permits, Spanish, timelines, waterproofing)...",
      allCategory: "All",
      noResultsTitle: "No matching questions found.",
      noResultsBody:
        "Try clearing your search filter or call us directly at (559) 480-9933.",
      categoryMap: {
        "General & Licensing": "General & Licensing",
        "ADUs & Cabins": "ADUs & Cabins",
        "Remodels & Decks": "Remodels & Decks",
        "Estimates & Permits": "Estimates & Permits",
      },
    },
    categoryLabels: {
      All: "All",
      ADUs: "ADUs",
      Cabins: "Cabins",
      "Kitchen & Bath Remodels": "Kitchen & Bath Remodels",
      Decks: "Decks",
      "New Construction": "New Construction",
    } as Record<"All" | ProjectCategory, string>,
  },
  es: {
    nav: {
      home: "Inicio",
      services: "Servicios",
      projects: "Proyectos",
      about: "Nosotros",
      process: "Proceso y Preguntas",
      serviceAreas: "Áreas de Servicio",
      contact: "Contacto",
      cta: "Solicitar Estimado Gratis",
      viewAllServices: "Ver los 5 Servicios",
      topHours: "Dunlap, CA • Lun–Vie: 8 AM – 5 PM",
      callLabel: "Llamar",
      freeEstimates: "Estimado Gratis",
    },
    footer: {
      summary:
        "Construcción residencial con licencia en California especializada en ADUs, Cabañas, Remodelaciones de Cocina y Baño, Decks y Construcción Nueva—dirigida por Arely Fernandez (Vicepresidenta).",
      servicesTitle: "Nuestros Servicios",
      exploreAllServices: "Explorar los 5 Servicios",
      companyTitle: "Empresa y Áreas",
      contactTitle: "Contacto y Oficina",
      leaderLabel: "Contacto Directivo",
      scheduleBtn: "Agendar Estimado Gratis",
      rights: "Todos los derechos reservados.",
      viewMaps: "Google Maps",
    },
    home: {
      heroTitle:
        "Arquitectura y Construcción de Precisión en el Centro y Norte de California.",
      heroSubtitle:
        "construye ADUs a medida, Cabañas de montaña, Remodelaciones de Cocina y Baño, Decks y Construcción Nueva desde cero con ingeniería estructural, atención bilingüe y acabados superiores en Fresno, Clovis, Oakhurst, Windsor y Dunlap.",
      heroPrimaryCta: "Solicitar Estimado Gratis",
      heroCallCta: "Llamar (559) 480-9933",
      showcaseEyebrow: "Portafolio Diseño-Construcción",
      showcaseBtn: "Obras Destacadas",
      servicesEyebrow: "Especialidades Principales",
      servicesHeading:
        "ADUs, Cabañas, Remodelaciones de Cocina y Baño, Decks y Construcción Nueva",
      servicesCompareLink: "Comparar los 5 Servicios",
      explorePrefix: "Explorar",
      freeEstimateLink: "Estimado Gratis →",
      portfolioEyebrow: "Obras Destacadas",
      portfolioHeading: "Portafolio Residencial y Casos de Estudio en California",
      portfolioSubheading:
        "Filtre por categoría o abra cualquier proyecto para ver múltiples vistas, retos técnicos y solicitar un estimado similar.",
      portfolioAllLink: "Ver Galería Completa y Filtro por Ciudad",
      baEyebrow: "Transformación Real",
      baHeading: "Comparación Antes y Después de Remodelación",
      processEyebrow: "Metodología Diseño-Construcción",
      processHeading: "Proceso de 4 Pasos y Transparencia en Permisos",
      processLink: "Ver Proceso Completo y Preguntas",
      aboutEyebrow: "Estándares Estructurales",
      aboutHeading:
        "Estructura Sólida, Permisos Verificados y Acabados Limpios",
      aboutBody:
        "La gran arquitectura depende de una estructura firme y comunicación clara. Dirigidos por la Vicepresidenta Arely Fernandez, construimos cada obra bajo normas sísmicas, Title 24 e impermeabilización de California.",
      aboutBtn: "Sobre Sequoia Builders",
      areasBtn: "Explorar Áreas de Servicio",
      areasEyebrow: "Presencia Regional",
      areasHeading: "Atendiendo Fresno, Clovis, Oakhurst, Windsor y Dunlap",
      areasAllLink: "Ver Todas las Zonas",
      hqLabel: "Sede Central",
      localProjectsLink: "Proyectos Locales",
      faqEyebrow: "Guía para Propietarios",
      faqHeading: "Licencia, Permisos y Preguntas Frecuentes",
      faqAllLink: "Buscar en Todas las Preguntas",
      conciergeHeading: "Inicie su Proyecto en California con Total Confianza",
      conciergeSubheading:
        "Hable directamente con Arely Fernandez (Vicepresidenta) o use nuestro Asistente de 3 Pasos para agendar su estimado gratis en sitio.",
      directPhoneLabel: "Teléfono Directo",
      emailsLabel: "Correos Electrónicos",
      hqTitle: "Sede Central en Dunlap",
      hoursTitle: "Horario de Oficina",
      viewMapsListing: "Ver Perfil en Google Maps",
      getDirections: "Cómo Llegar",
    },
    projects: {
      allLabel: "Todos",
      allLocationsLabel: "Todas las Ciudades",
      filterByService: "Filtrar por Servicio",
      filterByLocation: "Filtrar por Ciudad en California",
      showing: "Mostrando",
      completedProject: "proyecto terminado",
      completedProjects: "proyectos terminados",
      resetFilters: "Restablecer Filtros",
      noMatchTitle: "Aún no hay proyectos con esa combinación exacta.",
      noMatchBody:
        "Construimos las 5 líneas de servicio en Fresno, Clovis, Oakhurst, Windsor y Dunlap—restablezca los filtros para ver el portafolio completo.",
      showAllBtn: "Mostrar Todos los Proyectos",
      seeMoreBtn: "Ver Más Proyectos",
      seeLessBtn: "Mostrar Solo Destacados",
      moreBuildsSuffix: "Obras Adicionales",
      viewCaseStudy: "Ver Caso de Estudio",
      photosSuffix: "Fotos",
      estimateSimilar: "Estimar Proyecto Similar",
      caseStudyLabel: "Caso de Estudio",
      viewsLabel: "Vistas",
      completedLabel: "Terminado en",
      siteChallenge: "Reto del Sitio",
      solution: "Solución Diseño-Construcción",
      scopeHighlights: "Puntos Clave del Alcance",
      estimateModalBtn: "Estimar un Proyecto Similar",
      exploreServiceBtn: "Explorar Detalles del Servicio",
      pageTitle: "Proyectos y Galería de Construcción en California",
      pageSubtitle:
        "Filtre nuestro portafolio por servicio o ciudad y haga clic en cualquier proyecto para abrir el caso de estudio con múltiples fotos.",
      baEyebrow: "Comparación Lado a Lado",
      baHeading: "Transformación Interactiva Antes y Después",
      ctaTitle: "¿Le Inspiró Alguno de Estos Proyectos?",
      ctaBody:
        "Agende una visita gratuita en sitio en Fresno, Clovis, Oakhurst, Windsor o Dunlap.",
    },
    beforeAfter: {
      showBefore: "Ver Antes",
      halfHalf: "50%",
      showAfter: "Ver Después",
      estimateSimilar: "Estimar Similar",
    },
    estimator: {
      eyebrow: "Asistente Interactivo de Planeación",
      title: "Estimador de Alcance y Rango de Inversión",
      badge: "Guía referencial sin compromiso",
      step1: "1. Seleccione el Servicio",
      step2: "2. Tamaño / Profundidad del Proyecto",
      step3: "3. Nivel de Materiales y Acabados",
      typicalLabel: "Duración:",
      permitsTitle:
        "Incluir Planos Arquitectónicos, Title 24 y Gestión de Permisos",
      permitsSubtitle:
        "Déjelo marcado si aún no cuenta con planos sellados por ciudad/condado",
      rangeEyebrow: "Rango Estimado de Planeación en California",
      durationLabel: "Duración Típica:",
      useInForm: "Usar en Formulario de Estimado",
      disclaimer:
        "El precio final depende de accesos, pendiente/suelo, capacidad eléctrica y acabados seleccionados—verificados durante su estimado gratis en sitio.",
      scales: {
        compact: {
          label: "Compacto / Enfocado",
          desc: "ADU estudio, cabaña compacta, un baño o deck estándar",
        },
        standard: {
          label: "Residencial Estándar",
          desc: "ADU 1–2 recámaras, cabaña de montaña, cocina/baño completo o deck con pérgola",
        },
        custom: {
          label: "Ampliado / Multizona",
          desc: "Construcción nueva, cabaña amplia, aperturas estructurales o varias áreas",
        },
      },
      finishes: {
        essential: {
          label: "Acabado Funcional",
          desc: "Materiales durables bajo código, líneas limpias y gran retorno",
        },
        signature: {
          label: "Sello Sequoia",
          desc: "Gabinetes a medida, cuarzo, iluminación arquitectónica y cedro/compuesto",
        },
        architectural: {
          label: "Arquitectónico de Lujo",
          desc: "Madera pesada, vigas de acero, regaderas sin escalón, piedra y techo metálico",
        },
      },
    },
    form: {
      heading: "Asistente de Estimado Gratis",
      subheading:
        "Complete 3 pasos rápidos para su consulta gratuita en sitio. Hablamos Español — Estimados Gratis.",
      step1: "1. Servicio y Ciudad",
      step2: "2. Plazo y Alcance",
      step3: "3. Su Contacto",
      selectService: "Seleccione Servicio Principal",
      selectCity: "Seleccione Ciudad / Área en California",
      otherCa: "Otra Ciudad CA",
      nextStep2: "Continuar a Plazo y Alcance",
      timelineLabel: "Plazo Deseado del Proyecto",
      timelines: [
        "Lo Antes Posible",
        "En 1–3 Meses",
        "3–6 Meses (Planeación)",
        "6+ Meses",
      ],
      languageLabel: "Idioma Preferido para la Consulta",
      notesLabel: "Alcance y Detalles del Proyecto",
      back: "Atrás",
      nextStep3: "Continuar a Datos de Contacto",
      selectedLabel: "Seleccionado:",
      nameLabel: "Nombre Completo *",
      namePlaceholder: "Su nombre completo",
      phoneLabel: "Número de Teléfono *",
      emailLabel: "Correo Electrónico (Opcional)",
      submit: "Solicitar Estimado Gratis",
      errorRequired:
        "Por favor ingrese su nombre completo y número de teléfono para agendar su estimado gratis.",
      confirmedEyebrow: "Solicitud de Estimado Gratis Recibida",
      thankYou: "Gracias,",
      confirmedBody:
        "Su solicitud de estimado gratis fue preparada para Arely Fernandez (Vicepresidenta) y nuestro equipo.",
      summaryTitle: "Resumen de Solicitud",
      serviceSelected: "Servicio Seleccionado",
      cityTimeline: "Ciudad y Plazo",
      callbackPhone: "Teléfono de Contacto",
      preferredLang: "Idioma Preferido",
      scopeNotes: "Notas del Proyecto:",
      newInquiry: "Enviar Otra Solicitud",
      directLine: "Línea directa:",
    },
    servicesPage: {
      heroTitle:
        "ADUs, Cabañas, Remodelaciones de Cocina y Baño, Decks y Construcción Nueva",
      heroSubtitle:
        "Nuestras 5 líneas principales bajo una sola licencia de California—incluyendo pérgolas, patios techados, techos inclinados, siding y renovaciones completas.",
      typicalRange: "Rango Típico:",
      scopeTitle: "Alcance y Entregables Incluidos",
      exploreDetails: "Ver Detalles",
      requestEstimate: "Solicitar Estimado Gratis",
      bottomTitle: "¿Planea Varias Mejoras al Mismo Tiempo?",
      bottomBody:
        "Combine remodelación de cocina y baño, techo nuevo, siding, deck o un ADU bajo un solo calendario y licencia.",
      launchEstimator: "Abrir Estimador de Proyecto",
    },
    serviceDetail: {
      requestPrefix: "Solicitar Estimado Gratis de",
      estimateSuffix: "",
      scopeEyebrow: "Desglose de Alcance",
      scopeHeadingPrefix: "Qué Incluye Nuestro Servicio de",
      scopeHeadingSuffix: "",
      idealFor: "Ideal para Propietarios en California",
      benchmarkTitle: "Referencia de Planeación",
      durationPrefix: "Duración Típica:",
      benchmarkNote:
        "Cada propiedad es única. Entregamos un presupuesto exacto por escrito tras una visita gratuita en sitio en Español o Inglés.",
      execEyebrow: "Ejecución Paso a Paso",
      execHeadingPrefix: "Cómo Ejecutamos",
      recentEyebrow: "Obras Realizadas",
      recentHeadingPrefix: "Proyectos Recientes de",
      recentHeadingSuffix: "",
      allProjectsLink: "Todos los Proyectos Terminados",
      faqEyebrowSuffix: "Respuestas",
      faqHeading: "Preguntas Frecuentes",
      allServicesLabel: "Los 5 Servicios de Nuestra Tarjeta",
    },
    aboutPage: {
      heroTitle:
        "Construido sobre Responsabilidad, Estructura Sólida y Comunicación Clara",
      heroSubtitle:
        "Con sede en Dunlap, CA, Sequoia Builders & Remodeled Inc atiende propietarios en Fresno, Clovis, Oakhurst, Windsor y comunidades vecinas de California.",
      execLabel: "Dirección Ejecutiva",
      execNote: "Licencia CA #1160042 • 35671 E Kings Canyon Rd, Dunlap, CA",
      whoEyebrow: "Quiénes Somos",
      whoHeading:
        "Supervisión Directa en Cada Permiso y Obra en California",
      whoP1:
        "Los propietarios merecen trato directo y responsable de su contratista general. En Sequoia Builders & Remodeled Inc, la Vicepresidenta Arely Fernandez participa activamente en consultas, claridad de presupuesto y seguimiento hasta la inspección final.",
      whoP2:
        "Operando desde 35671 E Kings Canyon Rd, Dunlap, CA 93621, nuestro equipo construye ADUs, cabañas, remodelaciones de cocina y baño, decks y casas nuevas en Fresno, Clovis, Oakhurst, Windsor y Dunlap.",
      cardTitle: "Datos Verificados de Tarjeta y Licencia",
      licenseLabel: "Licencia de Contratista",
      leaderLabel: "Contacto Directivo",
      phoneLabel: "Teléfono Directo",
      emailLabel: "Correo Principal",
      officeLabel: "Oficina en Dunlap, CA",
      hoursLabel: "Horario de Atención",
      standardsEyebrow: "Nuestros Estándares",
      standardsHeading: "Lo Que Distingue a Sequoia Builders en Obra",
      pillars: [
        {
          title: "Integridad Estructural Primero",
          description:
            "Antes de instalar gabinetes, azulejo o fachada, verificamos zapatas, estructura sísmica, tapajuntas, impermeabilización de techo y pruebas de presión.",
        },
        {
          title: "Cumplimiento Licencia CA #1160042",
          description:
            "Contratista General activo en California bajo el Código de Construcción (CBC), normas energéticas Title 24 e inspecciones municipales.",
        },
        {
          title: "ESTIMADOS GRATIS • Atención Bilingüe",
          description:
            "Hablamos Español — Estimados Gratis. Propuestas, permisos y recorridos se entregan con claridad en Español o Inglés.",
        },
        {
          title: "Obras Limpias y Respetuosas",
          description:
            "Las remodelaciones en hogares habitados incluyen barreras contra polvo, protección de pisos, orden de materiales y limpieza diaria.",
        },
      ],
      bilingualHeading:
        "Construcción y Remodelación con Transparencia Total",
      bilingualBody:
        "Todo propietario merece comprender cada línea de su contrato, calendario de permisos e inspección estructural—tanto en Español como en Inglés.",
      bilingualBullets: [
        "Estimados gratis en sitio en el Centro y Norte de CA",
        "Alcances por escrito y transparencia por etapas",
      ],
      scheduleBtn: "Agendar Estimado Gratis",
    },
    processPage: {
      heroTitle: "Nuestro Proceso de 4 Pasos en Construcción y Remodelación",
      heroSubtitle:
        "Una obra predecible comienza con inspección cuidadosa del sitio, alcances transparentes y calendario disciplinado hasta la entrega final.",
      deliverablesLabel: "Entregables Clave de la Etapa",
      faqEyebrow: "Centro de Respuestas",
      faqHeading: "Preguntas Frecuentes",
      faqSubtitle:
        "Busque o filtre preguntas sobre la licencia #1160042, permisos de ADU y cabañas, estimados bilingües, tiempos de remodelación y decks.",
      ctaHeading: "¿Listo para el Paso 01: Su Recorrido Gratis en Sitio?",
      bookBtn: "Agendar Estimado Gratis",
    },
    serviceAreasPage: {
      heroTitle:
        "Sede en Dunlap, CA y Áreas de Servicio en el Centro y Norte de California",
      heroSubtitle:
        "Desde nuestra oficina en 35671 E Kings Canyon Rd, Dunlap, CA 93621, servimos a Fresno, Clovis, Oakhurst, Windsor, Dunlap y comunidades vecinas.",
      hqBadge: "(Sede)",
      hqEyebrow: "Sede Oficial en Google Maps",
      localFocusLabel: "Enfoque Constructivo Local",
      popularProjectsLabel: "Proyectos Populares en la Zona",
      nearbyLabel: "Comunidades Vecinas Atendidas",
      estimateIn: "Estimado Gratis en",
      browseProjects: "Ver Proyectos",
      bottomEyebrow: "Centro y Norte de California",
      bottomHeading:
        "¿Está Fuera de Fresno, Clovis, Oakhurst, Windsor o Dunlap?",
      bottomBody:
        "Construimos regularmente ADUs, Cabañas, Remodelaciones, Decks y Obra Nueva en ciudades vecinas del Valle Central, la Sierra y North Bay.",
      checkAddressBtn: "Consultar su Dirección en Línea",
    },
    contactPage: {
      heroTitle: "Estimados Gratis en Sitio y Estimador de Alcance",
      heroSubtitle:
        "Comuníquese con Arely Fernandez (Vicepresidenta) y el equipo de Sequoia Builders & Remodeled Inc para ADUs, Cabañas, Cocina y Baño, Decks y Construcción Nueva.",
      phoneTitle: "Teléfono (Toque para Llamar)",
      phoneSub: "ESTIMADOS GRATIS • Español e Inglés",
      emailsTitle: "Correos Oficiales",
      leaderTitle: "Dirección y Licencia",
      hoursTitle: "Horario Comercial",
      mapsEyebrow: "Perfil Oficial en Google Maps",
      serviceAreasLabel: "Áreas de Servicio:",
    },
    faq: {
      searchPlaceholder:
        "Buscar preguntas (ej. permisos ADU, español, tiempos, impermeabilización)...",
      allCategory: "Todas",
      noResultsTitle: "No se encontraron preguntas coincidentes.",
      noResultsBody:
        "Intente limpiar su búsqueda o llámenos directamente al (559) 480-9933.",
      categoryMap: {
        "General & Licensing": "General y Licencia",
        "ADUs & Cabins": "ADUs y Cabañas",
        "Remodels & Decks": "Remodelaciones y Decks",
        "Estimates & Permits": "Estimados y Permisos",
      },
    },
    categoryLabels: {
      All: "Todos",
      ADUs: "ADUs",
      Cabins: "Cabañas",
      "Kitchen & Bath Remodels": "Cocina y Baño",
      Decks: "Decks",
      "New Construction": "Construcción Nueva",
    } as Record<"All" | ProjectCategory, string>,
  },
} as const;

export function getUiStrings(language: Language) {
  return UI_STRINGS[language];
}
