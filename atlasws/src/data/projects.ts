// ============================================================
// src/data/projects.ts
// Central data source for all Atlas Tech projects
// ============================================================

export interface ProjectPreset {
  name: string;
  accent: string;
  accent2: string;
  desc: string;
}

// Reconocimiento internacional (para el roadmap de premios)
export interface Award {
  year: string;
  title: string;            // Ej. "The Best Invention of North America"
  medal: "gold" | "silver" | "bronze" | "honor" | "special";
  event: string;            // Ej. "ICAN"
  place: string;            // Ej. "Toronto, Canadá"
  flag: string;             // Emoji bandera
  note?: string;            // Distinción adicional
}

// Módulo de una suite modular (usado por CIVIA), con su estado real.
export interface SuiteModule {
  code: string;             // "01"
  key: string;              // "atencion"
  name: string;             // "CIVIA Atención"
  desc: string;             // descripción corta
  status: "Validado" | "MVP" | "En desarrollo" | "Concepto" | "Investigación";
}

export interface Project {
  slug: string;
  titulo: string;
  subtitulo: string;
  tagline: string;
  categoria: string;
  // Mismas etiquetas de estado que el resto del sitio (skill de marca).
  estado: "Validado" | "MVP" | "En desarrollo" | "Concepto" | "Investigación";
  año: string;
  descripcion: string;
  features: string[];
  stack: string[];
  industrias?: string[];
  presets?: ProjectPreset[];
  pricingDesde?: string;
  pricingDesc?: string;
  repoUrl?: string;
  demoUrl?: string;
  // Novedad del proyecto que la ficha del portafolio destaca (con su estado real).
  novedad?: { titulo: string; texto: string; estado: string };
  imagenCard: string;
  colorAccent: string;
  colorAccent2: string;
  // Campos opcionales usados por proyectos con historia/hardware (ej. Harvestt)
  creators?: string[];
  institution?: string;
  awards?: Award[];
  // Campos opcionales para suites modulares (ej. CIVIA)
  division?: string;
  modules?: SuiteModule[];  // suite modular
}

export const projects: Project[] = [
  // Atlas ONE dejó de ser "proyecto": es producto con página propia (/atlas-one).
  // Su contenido vive en src/site/content/atlasOne.ts.
  {
    slug: "harvestt",
    titulo: "Harvestt",
    subtitulo: "Agrotecnología con IA, premiada internacionalmente",
    tagline: "Germinar, cultivar y monitorear — desde tu casa hasta entornos extremos",
    categoria: "Inteligencia ciberfísica / AgroTech",
    estado: "MVP",
    año: "2017–2026",
    demoUrl: "https://harvestt-production.up.railway.app",
    repoUrl: "https://github.com/Ecamposg95/harvestt",
    novedad: {
      titulo: "HarvestT Cortex",
      texto:
        "La etapa 2026 del proyecto: una plataforma de investigación agronómica, software primero, con ontología pública de cultivos. Hoy opera con telemetría simulada; la integración con hardware está planeada.",
      estado: "En desarrollo",
    },
    descripcion:
      "Harvestt es un sistema automatizado de agrotecnología que integra inteligencia artificial: un invernadero controlado que acelera la germinación y el cultivo sin exposición al aire libre. Nacido en la ESIME Zacatenco del IPN, combina electrónica, termodinámica y software en una cámara a presión atmosférica con control de humedad, temperatura y fotoperiodo. Usa lógica difusa y visión por computadora con machine learning para identificar plantas por inspección de hojas y entregar nutrientes de forma óptima. Su evolución 2026 es un invernadero geodésico modular y desplegable, pensado para seguridad alimentaria en condiciones adversas.",
    features: [
      "Cámara controlada: humedad, temperatura y fotoperiodo",
      "Iluminación LED full-spectrum auto-ajustable",
      "Dispensador de nutrientes con base de datos de minerales",
      "Visión por computadora + machine learning (reconoce plantas por la hoja)",
      "Control por lógica difusa y análisis matemático",
      "App Harvestt: alertas, plan de cultivo y comunidad HarvesttER",
      "Invernadero geodésico modular y desplegable (visión 2026)",
      "Energías limpias y componentes reciclables",
    ],
    stack: ["IoT", "Computer Vision", "Machine Learning", "Lógica difusa", "Electrónica", "Termodinámica", "App móvil"],
    creators: [
      "Emmanuel Campos Genaro",
      "José Israel Romero Flores",
      "Leonardo Tonatiuh González García",
      "Luis Antonio Hernández Moha",
    ],
    institution: "ESIME Zacatenco · Instituto Politécnico Nacional (IPN)",
    awards: [
      {
        year: "2017",
        title: "Silver Medal",
        medal: "silver",
        event: "INTARG · International Invention & Innovation Show",
        place: "Katowice, Polonia",
        flag: "🇵🇱",
        note: "Categoría AgroTech",
      },
      {
        year: "2018",
        title: "The Best Invention of North America",
        medal: "special",
        event: "ICAN · TISIAS",
        place: "Toronto, Canadá",
        flag: "🇨🇦",
        note: "Única representación nacional y latinoamericana ganadora",
      },
      {
        year: "2019",
        title: "Gold Medal",
        medal: "gold",
        event: "ICAN · International Invention Innovation Competition",
        place: "Canadá",
        flag: "🇨🇦",
      },
      {
        year: "2021",
        title: "Honorary Medal",
        medal: "honor",
        event: "ICAN · Romanian Polytechnic University",
        place: "Rumania",
        flag: "🇷🇴",
      },
    ],
    colorAccent: "#10B981",
    colorAccent2: "#34D399",
    imagenCard: "/images/projects/harvestt/harvestt-product.jpg",
  },
  // CIVIA sustituye a la ficha de SIGMA (nombre anterior, sin código). Contenido según el
  // repo civIA (v0.3, último cambio 09.07.2026): MVP de CIVIA Agua con datos de ejemplo.
  {
    slug: "civia",
    titulo: "CIVIA",
    subtitulo: "Plataforma GovTech para organismos operadores de agua",
    tagline: "Recibe, turna, atiende, documenta, mide y mejora",
    categoria: "GovTech / Sector Público",
    estado: "MVP",
    novedad: {
      titulo: "Dónde está hoy",
      texto:
        "CIVIA Agua funciona de punta a punta como demostración con datos de ejemplo: del reporte ciudadano a la orden de trabajo cerrada. Todavía no opera en un organismo. La línea para gobiernos municipales está en concepto.",
      estado: "MVP",
    },
    año: "2026",
    descripcion:
      "CIVIA es una suite GovTech modular para la operación de entes públicos. Su primera línea, CIVIA Agua, atiende a organismos operadores de agua, alcantarillado y saneamiento: convierte cada reporte ciudadano en una orden de trabajo trazable, medible y auditable. Hoy es un MVP que funciona como demostración con datos de ejemplo.",
    features: [
      "Reporte ciudadano con folio y seguimiento en línea, sin crear cuenta",
      "Solicitudes y quejas con área responsable, estatus e historial",
      "Órdenes de trabajo con cuadrilla, evidencia de antes y después y cierre",
      "Oficialía de partes con turnado y control de vencimientos",
      "Reparto de agua en pipas con rutas y volumen entregado",
      "Calidad del agua por punto de muestreo, con semáforo",
      "Inspecciones de campo en tablero, con inspector y dictamen",
      "Tablero ejecutivo, mapa operativo e informe en PDF",
      "Varios organismos en una sola plataforma, cada uno con su marca, roles y folios",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "React", "TypeScript", "Tailwind CSS"],
    industrias: [
      "Organismos operadores de agua",
      "Alcantarillado y saneamiento",
      "Atención a usuarios",
      "Operación hidráulica",
      "Contraloría y transparencia",
      "Gobiernos municipales (en concepto)",
    ],
    modules: [
      { code: "01", key: "core", name: "CIVIA Core", desc: "Organismos, áreas, usuarios, roles, folios, catálogos, auditoría y marca por organismo.", status: "MVP" },
      { code: "02", key: "atencion", name: "CIVIA Atención", desc: "Solicitudes y quejas: folio, domicilio, categoría, canal, evidencia, área responsable, historial y satisfacción.", status: "MVP" },
      { code: "03", key: "operacion", name: "CIVIA Operación", desc: "Órdenes de trabajo desde una solicitud: cuadrilla, prioridad, agenda, evidencia, materiales y cierre.", status: "MVP" },
      { code: "04", key: "portal", name: "CIVIA Portal Ciudadano", desc: "Micrositio público: la persona levanta su reporte, recibe folio y sigue el avance en una línea de tiempo.", status: "MVP" },
      { code: "05", key: "padron", name: "CIVIA Padrón", desc: "Padrón básico de usuarios y cuentas de servicio, pensado para integrarse con el sistema comercial.", status: "MVP" },
      { code: "06", key: "oficialia", name: "CIVIA Oficialía", desc: "Oficialía de partes: documentos recibidos, turnado, plazos y control de vencimientos.", status: "MVP" },
      { code: "07", key: "pipas", name: "CIVIA Pipas", desc: "Reparto de agua en carro cisterna: rutas, volumen entregado, estatus y mapa.", status: "MVP" },
      { code: "08", key: "calidad", name: "CIVIA Calidad", desc: "Puntos de muestreo y muestras de cloro residual, pH y turbiedad, con semáforo y mapa por zona.", status: "MVP" },
      { code: "09", key: "inspecciones", name: "CIVIA Inspecciones", desc: "Órdenes de inspección en tablero, con asignación de inspector y dictamen.", status: "MVP" },
      { code: "10", key: "intelligence", name: "CIVIA Intelligence", desc: "Tablero ejecutivo con indicadores y gráficas por categoría, área y estatus.", status: "MVP" },
      { code: "11", key: "geo", name: "CIVIA Geo", desc: "Mapa operativo con reportes georreferenciados y filtros por categoría y estatus.", status: "MVP" },
      { code: "12", key: "reportes", name: "CIVIA Reportes", desc: "Comparativos por periodo, tendencias e informe en PDF con la marca del organismo.", status: "MVP" },
      { code: "13", key: "municipal", name: "CIVIA Municipal", desc: "Atención ciudadana, trámites, expedientes, transparencia y obras para gobiernos municipales.", status: "Concepto" },
    ],
    pricingDesde: "A medida",
    pricingDesc: "Aún sin precio público. Empezamos con un diagnóstico del organismo y una demostración configurada con su estructura.",
    colorAccent: "#2e6fb0",
    colorAccent2: "#5b9bd5",
    imagenCard: "/images/projects/sigma-card.jpg",
  },
  {
    slug: "open-cashback",
    titulo: "Open Cashback",
    subtitulo: "Infraestructura abierta de cashback, lealtad y recompensas programables",
    tagline: "Convierte cada compra en una recompensa programable",
    categoria: "Blockchain / Fintech / Loyalty",
    estado: "En desarrollo",
    año: "2026",
    division: "Atlas Web3",
    descripcion:
      "Open Cashback es una plataforma abierta y API-first de cashback, lealtad y recompensas programables para comercios físicos y digitales. Cada compra genera valor de regreso para el cliente —cashback, puntos o saldo de recompensa— mientras el negocio obtiene datos accionables de recompra, frecuencia y lifetime value. Arranca como un ledger transaccional confiable en PostgreSQL y está diseñada para evolucionar hacia una capa blockchain de auditoría: hashes de integridad, batch anchoring y, eventualmente, smart contracts y recompensas tokenizadas. Se integra con POS, ERP y e-commerce, y forma parte del ecosistema de productos de Atlas Tech.",
    features: [
      "Wallet de recompensas por cliente",
      "Cashback con tasa configurable por organización",
      "Ledger transaccional auditable (fuente de verdad)",
      "Redención de saldo y reverso por cancelación",
      "Hashes de integridad encadenados en cada movimiento",
      "Idempotencia en ventas",
      "Reportes básicos de emisión y redención",
      "En la hoja de ruta: autenticación por API key y webhooks, motor de campañas, expiraciones, validaciones antifraude y anclaje en cadena (hoy simulado)",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "React", "Solidity", "Hardhat"],
    industrias: [
      "Retail y conveniencia",
      "Restaurantes y cafeterías",
      "Cadenas y franquicias",
      "Mayoristas y distribuidores",
      "E-commerce",
      "Plataformas POS / ERP",
      "Gimnasios y clínicas",
      "Marketplaces",
    ],
    pricingDesde: "Modelo previsto",
    pricingDesc: "Aún sin precio público. Modelo previsto: SaaS por comercio o sucursal, comisión por transacción, white-label para marcas y add-on premium para Atlas POS / Atlas ERP.",
    novedad: {
      titulo: "Dónde está hoy",
      texto:
        "El núcleo funciona en desarrollo: wallet, ventas, cashback, redención y ledger con hashes encadenados. Aún no está desplegado ni abierto a comercios; autenticación, campañas y anclaje en cadena siguen en la hoja de ruta.",
      estado: "En desarrollo",
    },
    repoUrl: "https://github.com/Ecamposg95/open-cashback",
    colorAccent: "#8b5cf6",
    colorAccent2: "#22d3ee",
    imagenCard: "/images/projects/open-cashback-card.jpg",
  },
];

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);
