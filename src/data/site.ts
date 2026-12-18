import type { ImageMetadata } from 'astro';

/**
 * Contenido central del sitio.
 * Fuente: perfil de Instagram @adb.vertical (biografía y publicación
 * "¡Llevamos tus proyectos más alto!"). No agregar datos no confirmados.
 */

export const site = {
  name: 'ADB VERTICAL',
  legalTagline: 'Soluciones Vertical',
  tagline: 'Especialistas en ascensores',
  slogan: 'Llevamos tus proyectos más alto.',
  closing: 'Tu aliado en soluciones de elevación.',
  description:
    'ADB VERTICAL, especialistas en ascensores en Lima. Mantenimiento preventivo y correctivo, contratos de fabricación y venta de motores, repuestos y suministros.',
  city: 'Lima, Perú',
  whatsapp: {
    display: '+51 922 248 755',
    number: '51922248755',
  },
  instagram: {
    handle: '@adb.vertical',
    url: 'https://www.instagram.com/adb.vertical/',
  },
};

/** Crea un enlace de WhatsApp con un mensaje ya escrito. */
export function waLink(message = 'Hola ADB VERTICAL, quisiera información sobre sus servicios.') {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const services = [
  {
    id: 'mantenimiento',
    short: 'Mantenimiento',
    title: 'Mantenimiento preventivo y correctivo',
    text: 'Atendemos el mantenimiento preventivo y correctivo de ascensores para que tu equipo funcione con seguridad y eficiencia.',
    points: ['Mantenimiento preventivo', 'Mantenimiento correctivo'],
    icon: 'wrench',
    message: 'Hola ADB VERTICAL, quisiera cotizar el servicio de mantenimiento de ascensores.',
  },
  {
    id: 'fabricacion',
    short: 'Fabricación',
    title: 'Contratos de fabricación',
    text: 'Desarrollamos contratos de fabricación de ascensores de acuerdo con los requerimientos de tu proyecto.',
    points: ['Contratos de fabricación', 'Atención según tu proyecto'],
    icon: 'building',
    message: 'Hola ADB VERTICAL, quisiera información sobre contratos de fabricación de ascensores.',
  },
  {
    id: 'repuestos',
    short: 'Repuestos',
    title: 'Venta de motores, repuestos y suministros',
    text: 'Ofrecemos motores, repuestos y suministros para ascensores. Consúltanos por el componente que necesitas.',
    points: ['Motores', 'Repuestos', 'Suministros'],
    icon: 'gear',
    message: 'Hola ADB VERTICAL, quisiera consultar por motores, repuestos o suministros para ascensores.',
  },
] as const;

export const reasons = [
  {
    icon: 'medal',
    title: 'Experiencia y compromiso',
    text: 'Contamos con la experiencia y el compromiso para responder a las necesidades de tu edificio o proyecto.',
  },
  {
    icon: 'layers',
    title: 'Soluciones integrales',
    text: 'Mantenimiento, fabricación y venta de repuestos en un solo lugar, con un mismo equipo.',
  },
  {
    icon: 'shield',
    title: 'Seguridad',
    text: 'La seguridad de los usuarios es el centro de cada trabajo que realizamos.',
  },
  {
    icon: 'bolt',
    title: 'Eficiencia',
    text: 'Buscamos que tu ascensor opere de forma eficiente y continua.',
  },
  {
    icon: 'handshake',
    title: 'Confianza',
    text: 'Trabajamos para que tengas la tranquilidad de contar con un aliado confiable.',
  },
  {
    icon: 'chat',
    title: 'Atención directa',
    text: 'Escríbenos por WhatsApp y conversa directamente con nuestro equipo.',
  },
] as const;

/**
 * Proyectos realizados. Aún no hay proyectos publicados con fotos reales,
 * por eso la lista está vacía y la sección muestra un mensaje temporal.
 * Para agregar uno: coloca la foto en src/assets/proyectos/ e impórtala aquí, ej.:
 *   import obra1 from '../assets/proyectos/obra-1.jpg';
 *   { title: 'Mantenimiento de ascensor', place: 'Miraflores, Lima', service: 'Mantenimiento', image: obra1 }
 */

export const projects: {
  title: string;
  place?: string;
  service: string;
  image: ImageMetadata;
}[] = [];
