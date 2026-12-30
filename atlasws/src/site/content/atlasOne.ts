// ============================================================
// Atlas ONE — contenido del producto en producción.
// Cifras: solo las autorizadas, siempre con fuente, periodo y corte.
// ============================================================
import type { Status } from "./status";

export const atlasOneStatus: Status = "Validado";

export const head = {
  title: "El problema no es cobrar — es operar sin visibilidad.",
  text: "Atlas ONE es la suite todo-en-uno para operar, vender, controlar y escalar negocios físicos desde una sola plataforma. Empiezas con el punto de venta y activas módulos conforme creces.",
};

export interface Figure {
  value: string;
  label: string;
  source: string;
  period: string;
  cutoff: string;
}

const SOURCE = { source: "datos de operación de Atlas ONE", period: "90 días", cutoff: "09.09.2026" };

export const figures: Figure[] = [
  { value: "$80.1M MXN", label: "en ventas registradas", ...SOURCE },
  { value: "134,844", label: "tickets procesados", ...SOURCE },
  { value: "$593.93", label: "ticket promedio", ...SOURCE },
];

// Cifras anuales (brochure 2026, p. 06; autorizadas en la skill de marca).
// El acumulado de 2026 se retiró el 30.12.2026: vuelve cuando haya monto exacto y fecha de corte.
export const yearFigures: { value: string; label: string }[] = [
  { value: "13", label: "sucursales activas operando sobre Atlas ONE" },
];
export const yearFiguresNote = "Fuente: datos de operación de Atlas ONE. Periodo: 2026.";

// Estados según el registro de módulos del repo atlas-one (revisión del 14.12.2026).
export const modules: { name: string; text: string; status: Status }[] = [
  { name: "Punto de venta y caja", text: "Cobro rápido, cotizaciones y pedidos, devoluciones con autorización, vales de tienda y corte de caja.", status: "Validado" },
  { name: "Inventario y catálogo", text: "Variantes de talla y color, precio por sucursal, conteo, carga de mercancía, etiquetas y consulta con el teléfono.", status: "Validado" },
  { name: "Personal y asistencia", text: "Usuarios, permisos por rol y asistencia por sucursal. La nómina vive en Atlas ONE People.", status: "Validado" },
  { name: "Clientes y cobranza", text: "Ficha completa de cada cliente, seguimiento, estado de cuenta y portal de cliente.", status: "Validado" },
  { name: "Compras, bodegas y logística", text: "Compras y gastos, bodega central y de tienda con entradas y salidas autorizadas, y traspasos con recepción y aclaración de diferencias.", status: "Validado" },
  { name: "Multi-sucursal y reportes", text: "Varias sucursales, roles y permisos desde una sola cuenta, con reportes y valor de la tienda.", status: "Validado" },
  { name: "Tienda en línea", text: "Tu catálogo publicado con fotos, sincronizado con las existencias de la tienda.", status: "MVP" },
  { name: "Restaurante, café y bar", text: "Mesas, comandas, cocina, recetas con costeo y control de botellas.", status: "MVP" },
  { name: "Citas y servicios", text: "Agenda, comisiones y membresías para barberías, estética y consultorios.", status: "En desarrollo" },
  { name: "Facturación electrónica", text: "Hoy cada venta desglosa IVA y lleva claves SAT por producto; el timbrado de CFDI está en construcción.", status: "En desarrollo" },
  { name: "Atlas ONE AI", text: "Copilotos y predicciones sobre tu operación: qué comprar, quién dejó de venir, dónde se pierde margen.", status: "En desarrollo" },
];

// Atlas Core: el núcleo de Atlas ONE (en los repos, Atlas BOS). Cada otro software de
// Atlas es un módulo que se activa sobre él. Estados según los repos al 22.12.2026.
export const core = {
  label: "Atlas Core",
  title: "Un núcleo. Cada software, un módulo.",
  text: "Atlas ONE se construye sobre Atlas Core: el núcleo API-first que comparten todos nuestros sistemas, con usuarios y roles, productos, inventario, ventas, caja y la estructura de datos. Encima se activan módulos y presets por giro, y sobre la misma base construimos las implementaciones a la medida de Atlas Solutions.",
  modules: [
    { name: "Atlas ONE POS", text: "La caja como aplicación propia: solo lo que se usa en el mostrador, sobre el mismo catálogo y las mismas existencias.", status: "MVP" },
    { name: "Atlas ONE WMS", text: "Almacén por ubicaciones sobre el mismo catálogo: recepción, reacomodo, conteo físico, conciliación de existencias, plano y vista de la bodega en 3D.", status: "MVP" },
    { name: "Atlas ONE CRM", text: "Lo que pasa antes y después de la venta: prospectos, oportunidades por etapa, seguimiento y cobranza. Por ahora, para dueños y administración.", status: "MVP" },
    { name: "Atlas ONE People", text: "Personal, asistencia y nómina: checador con rostro o PIN en una tableta fija, nómina quincenal y recibos en PDF. Se puede entrar con la cuenta de Atlas ONE.", status: "MVP" },
    { name: "Atlas Financials", text: "Finanzas y contabilidad sin saber contabilidad: registras en tu lenguaje y por debajo corre la partida doble. Un primer cliente ya lo opera; el timbrado de facturas está en construcción.", status: "MVP" },
    { name: "Print Agent", text: "Impresión de tickets y etiquetas desde la caja y el almacén. En producción en Atlas ONE.", status: "Validado" },
    { name: "Atlas Booking", text: "Reservas en línea: eliges profesional, ves disponibilidad real y confirmas la cita.", status: "Concepto" },
  ] as { name: string; text: string; status: Status }[],
};

// Aplicaciones de la suite que se muestran con captura. Las capturas salen de las
// aplicaciones reales corriendo en local, con datos de ejemplo (nunca de producción).
export interface SuiteApp {
  id: string;
  tab: string;
  name: string;
  title: string;
  text: string;
  points: string[];
  image: string;
  alt: string;
  width: number;
  height: number;
}

export const suite = {
  title: "Una cuenta. Cada área con su aplicación.",
  text: "La caja, la bodega y el equipo comercial no necesitan ver lo mismo. Cada quien entra con su usuario de Atlas ONE, a la aplicación de su área, y todas trabajan sobre el mismo catálogo y los mismos clientes.",
  note: "Capturas de las aplicaciones con datos de ejemplo.",
  apps: [
    {
      id: "pos",
      tab: "Caja",
      name: "Atlas ONE POS",
      title: "Cobrar sin distracciones.",
      text: "La caja como aplicación propia, con las pantallas que el equipo del mostrador ya conoce.",
      points: [
        "Efectivo, tarjeta, transferencia o pago mixto",
        "Precio de menudeo, mayoreo y caja completa",
        "Corte con conteo ciego y devoluciones por ticket",
      ],
      image: "/images/atlas-one/pos-cobrar.webp",
      alt: "Pantalla Cobrar de Atlas ONE POS: productos a la izquierda, carrito con dos artículos y botones de efectivo, tarjeta, transferencia y mixto.",
      width: 1366,
      height: 768,
    },
    {
      id: "wms",
      tab: "Bodega",
      name: "Atlas ONE WMS",
      title: "Saber en qué estante está cada pieza.",
      text: "Dibujas el plano de tu bodega y el sistema la levanta en 3D, con lo que guarda cada estante.",
      points: [
        "Recepción, reacomodo y traspasos entre sucursales",
        "Conteo físico desde el estante",
        "Conciliación con las existencias de Atlas ONE",
      ],
      image: "/images/atlas-one/wms-bodega-3d.webp",
      alt: "Vista Bodega en 3D de Atlas ONE WMS: siete estantes levantados sobre el plano, con ubicaciones ocupadas y vacías.",
      width: 1600,
      height: 900,
    },
    {
      id: "crm",
      tab: "Ventas",
      name: "Atlas ONE CRM",
      title: "Que ninguna venta se enfríe.",
      text: "De quien pregunta por primera vez a quien ya compra: cada oportunidad con su etapa y su próximo paso.",
      points: [
        "Prospectos y oportunidades por etapa, con pronóstico",
        "Llamadas, tareas y promesas de pago en Mi día",
        "Estados de cuenta y cobranza con los saldos de Atlas ONE",
      ],
      image: "/images/atlas-one/crm-oportunidades.webp",
      alt: "Tablero de oportunidades de Atlas ONE CRM: tres columnas, primer contacto, propuesta y negociación, con montos de ejemplo.",
      width: 1600,
      height: 900,
    },
  ] as SuiteApp[],
};

export const verticalsLine =
  "Una barbería, una ferretería y un restaurante no operan igual. El software tampoco debería sentirse igual.";

export const verticals: string[] = [
  "Punto de venta",
  "Retail y ferretería",
  "Barbería",
  "Belleza y estética",
  "Salud y consultorios",
  "Restaurante",
  "Cafetería",
  "Bar",
  "Servicios técnicos",
  "Enterprise",
  "Custom",
];

// Mínimos de la tabla de planes: ONE FREE $0 y ONE START $499 al mes
// (repo atlas-one, app/services/plans.py). Si cambia la tabla, cambia aquí y en seo.config.json.
export const pricing = {
  from: "Plan gratis. De pago desde $499 MXN al mes, más IVA",
  paidFrom: "$499 MXN al mes, más IVA",
  trial: "1 mes gratis",
  text: "Un mes para validar en operación real. Crece dentro del sistema, sin reinstalar nada: cada mejora es activación, no migración.",
};

export const stack: string[] = ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "PWA"];

export const landingUrl = "https://atlasone.com.mx";
export const appUrl = "https://app.atlasone.com.mx";

export const bridgeToCortex = {
  title: "Los órganos y el cerebro.",
  text: "Atlas ONE registra lo que pasa en tu negocio. Atlas Cortex lo entiende, planea y ejecuta. Juntos son la base de una empresa operada por humanos y agentes.",
};
