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
// Llevan fuente y periodo; falta la fecha de corte exacta (pendiente de los founders).
export const yearFigures: { value: string; label: string }[] = [
  { value: "$350M MXN", label: "procesados en la plataforma durante 2026" },
  { value: "13", label: "sucursales activas operando sobre Atlas ONE" },
];
export const yearFiguresNote = "Fuente: datos de operación de Atlas ONE. Periodo: 2026.";

// Estados según el registro de módulos del repo atlas-one (revisión del 14.12.2026).
export const modules: { name: string; text: string; status: Status }[] = [
  { name: "Punto de venta y caja", text: "Cobro rápido, cotizaciones y pedidos, devoluciones con autorización, vales de tienda y corte de caja.", status: "Validado" },
  { name: "Inventario y catálogo", text: "Variantes de talla y color, precio por sucursal, conteo, carga de mercancía, etiquetas y consulta con el teléfono.", status: "Validado" },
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
// Atlas es un módulo que se activa sobre él. Estados según los repos al 14.12.2026.
export const core = {
  label: "Atlas Core",
  title: "Un núcleo. Cada software, un módulo.",
  text: "Atlas ONE se construye sobre Atlas Core: el núcleo API-first que comparten todos nuestros sistemas, con usuarios y roles, productos, inventario, ventas, caja y la estructura de datos. Encima se activan módulos y presets por giro, y sobre la misma base construimos las implementaciones a la medida de Atlas Solutions.",
  modules: [
    { name: "Atlas Financials", text: "Finanzas y contabilidad sin saber contabilidad: registras en tu lenguaje y por debajo corre la partida doble. Un primer cliente ya lo opera; el timbrado de facturas está en construcción.", status: "MVP" },
    { name: "Atlas ONE WMS", text: "Almacén por ubicaciones sobre el mismo catálogo: recepción, reacomodo, conteo físico, conciliación de existencias y vista de la bodega en 3D.", status: "MVP" },
    { name: "Print Agent", text: "Impresión de tickets y etiquetas desde la caja y el almacén. En producción en Atlas ONE.", status: "Validado" },
    { name: "Atlas Booking", text: "Reservas en línea: eliges profesional, ves disponibilidad real y confirmas la cita.", status: "Concepto" },
  ] as { name: string; text: string; status: Status }[],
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

export const pricing = {
  from: "Desde $12 MXN al día",
  trial: "1 mes gratis",
  text: "Un mes para validar en operación real. Crece dentro del sistema, sin reinstalar nada: cada mejora es activación, no migración.",
};

export const stack: string[] = ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "PWA"];

export const landingUrl = "https://atlasone.com.mx";

export const bridgeToCortex = {
  title: "Los órganos y el cerebro.",
  text: "Atlas ONE registra lo que pasa en tu negocio. Atlas Cortex lo entiende, planea y ejecuta. Juntos son la base de una empresa operada por humanos y agentes.",
};
