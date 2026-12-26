export type MediaSlotId =
  | "hero-showcase"
  | "about-lab-static"
  | "about-lab-dynamic"
  | "demo-fwp24b"
  | "demo-forjax"
  | "spoke-dtc-hero"
  | "spoke-industrial-hero"
  | "savings-slide-01"
  | "savings-slide-02"
  | "savings-slide-03"
  | "savings-slide-04";

export type MediaSlotType = "placeholder" | "image" | "video" | "embed";

export interface VideoReelItem {
  src: string;
  label: string;
  gain?: number;
}

export interface MediaSlotConfig {
  id: MediaSlotId;
  type: MediaSlotType;
  src?: string;
  videoWebm?: string;
  videoMp4?: string;
  videoReel?: VideoReelItem[];
  crossfadeSec?: number;
  switchAtSec?: number;
  poster?: string;
  embedUrl?: string;
  aspectClass: string;
  objectPosition?: string;
  sizes: string;
  priority?: boolean;
  allowAudio?: boolean;
  seamlessLoop?: boolean;
  alt: string;
  label: string;
  spec: {
    desktopSize: string;
    mobileSize: string;
    exportRec: string;
    maxWeight: string;
    targetPath: string;
  };
}

export const MEDIA_SLOTS: Record<MediaSlotId, MediaSlotConfig> = {
  "hero-showcase": {
    id: "hero-showcase",
    type: "image",
    src: "/media/hero-showcase.webp",
    aspectClass: "aspect-[16/10]",
    sizes: "(min-width: 1024px) 42vw, 100vw",
    priority: true,
    alt: "Flujo de conversión Zentrelab: botón Comprar ahora conectado a Pago aprobado y curva de conversión",
    label: "HERO · SHOWCASE",
    spec: {
      desktopSize: "480×300 px (aspect-[16/10])",
      mobileSize: "335×209 px (aspect-[16/10])",
      exportRec: "1280×800 px WebP editorial LCP (< 120 KB)",
      maxWeight: "WebP < 120 KB",
      targetPath: "/public/media/hero-showcase.webp",
    },
  },
  "about-lab-static": {
    id: "about-lab-static",
    type: "image",
    src: "/media/about-lab-static.webp",
    aspectClass: "aspect-[4/3]",
    sizes: "(min-width: 1024px) 44vw, 100vw",
    alt: "Fotografía editorial del laboratorio de ingeniería web Zentrelab",
    label: "NOSOTROS · ESTUDIO",
    spec: {
      desktopSize: "520×390 px",
      mobileSize: "335×251 px",
      exportRec: "1200×900 px WebP (escena editorial de estudio / arquitectura)",
      maxWeight: "WebP < 120 KB",
      targetPath: "/public/media/about-lab-static.webp",
    },
  },
  "about-lab-dynamic": {
    id: "about-lab-dynamic",
    type: "video",
    videoMp4: "/media/about-lab-console.mp4",
    videoReel: [
      { src: "/media/about-lab-console.mp4", label: "01 · Consola", gain: 0.62 },
      { src: "/media/about-lab-nodes.mp4", label: "02 · Nodos", gain: 1 },
    ],
    crossfadeSec: 1.1,
    switchAtSec: 8.65,
    poster: "/media/about-lab-reel-poster.webp",
    aspectClass: "aspect-video",
    sizes: "(min-width: 1280px) 1088px, (min-width: 640px) 92vw, 100vw",
    priority: false,
    allowAudio: true,
    seamlessLoop: true,
    alt: "Reel dual Zentrelab: consola Zen activando cuatro nodos y recorrido macro iluminado en bucle continuo",
    label: "REEL · ZENTRELAB",
    spec: {
      desktopSize: "1088×612 px (aspect-video 16:9)",
      mobileSize: "335×188 px (aspect-video 16:9)",
      exportRec: "2× 1280×720 px (16:9, H.264 + AAC, cross-fade equal-power ~17.3 s)",
      maxWeight: "Clip 1 ~1.86 MB + Clip 2 ~2.81 MB lossless faststart | Poster 22.4 KB",
      targetPath: "/public/media/about-lab-{console,nodes}.mp4",
    },
  },
  "demo-fwp24b": {
    id: "demo-fwp24b",
    type: "video",
    videoMp4: "/media/demo-fwp24b.mp4",
    poster: "/media/demo-fwp24b-poster.webp",
    aspectClass: "aspect-[16/10]",
    sizes: "(min-width: 768px) 48vw, 100vw",
    priority: false,
    allowAudio: false,
    seamlessLoop: true,
    alt: "Recorrido en video del caso piloto fwp-24b en bucle continuo",
    label: "DEMO 01 · fwp-24b",
    spec: {
      desktopSize: "560×350 px",
      mobileSize: "335×209 px",
      exportRec: "1280×720 px (H.264, loop limpio 10 s lossless faststart + poster WebP)",
      maxWeight: "MP4 3.02 MB lossless faststart | Poster 46.6 KB",
      targetPath: "/public/media/demo-fwp24b.mp4",
    },
  },
  "demo-forjax": {
    id: "demo-forjax",
    type: "placeholder",
    aspectClass: "aspect-[16/10]",
    sizes: "(min-width: 768px) 48vw, 100vw",
    alt: "Vista previa industrial del caso piloto FORJAX en Antofagasta",
    label: "DEMO 02 · FORJAX",
    spec: {
      desktopSize: "560×350 px",
      mobileSize: "335×209 px",
      exportRec: "1280×800 px (WebP) o foto de obra/taller",
      maxWeight: "WebP < 120 KB",
      targetPath: "/public/media/demo-forjax.webp",
    },
  },
  "spoke-dtc-hero": {
    id: "spoke-dtc-hero",
    type: "placeholder",
    aspectClass: "aspect-[4/5]",
    sizes: "(min-width: 1024px) 38vw, 100vw",
    priority: true,
    alt: "Recorrido vertical de tienda de productos y pago integrado",
    label: "TIENDAS ONLINE",
    spec: {
      desktopSize: "440×550 px",
      mobileSize: "335×419 px",
      exportRec: "900×1125 px WebP o reel silencioso 8–12 s",
      maxWeight: "WebP < 120 KB | WebM < 2.2 MB | MP4 < 2.8 MB",
      targetPath: "/public/media/spoke-dtc-hero.{webp,webm,mp4}",
    },
  },
  "spoke-industrial-hero": {
    id: "spoke-industrial-hero",
    type: "placeholder",
    aspectClass: "aspect-[16/10]",
    sizes: "(min-width: 1024px) 44vw, 100vw",
    priority: true,
    alt: "Servicios industriales y operaciones para empresas en Antofagasta",
    label: "SERVICIOS PARA EMPRESAS",
    spec: {
      desktopSize: "520×325 px",
      mobileSize: "335×209 px",
      exportRec: "1280×800 px WebP (foto industrial o loop terreno)",
      maxWeight: "WebP < 120 KB | WebM < 2 MB",
      targetPath: "/public/media/spoke-industrial-hero.{webp,webm,mp4}",
    },
  },
  "savings-slide-01": {
    id: "savings-slide-01",
    type: "placeholder",
    aspectClass: "aspect-[16/10]",
    sizes: "(min-width: 1024px) 44vw, 86vw",
    priority: false,
    alt: "Comparativa visual de pago único frente a mensualidades en dólares",
    label: "AHORRO · 01",
    spec: {
      desktopSize: "480×300 px",
      mobileSize: "288×180 px",
      exportRec: "1280×800 px WebP editorial P1 (< 120 KB) o loop limpio 6–10 s",
      maxWeight: "WebP < 120 KB | MP4 < 2.5 MB",
      targetPath: "/public/media/savings-slide-01.webp",
    },
  },
  "savings-slide-02": {
    id: "savings-slide-02",
    type: "placeholder",
    aspectClass: "aspect-[16/10]",
    sizes: "(min-width: 1024px) 44vw, 86vw",
    priority: false,
    alt: "Propiedad total de tu dominio, página web y clientes",
    label: "AHORRO · 02",
    spec: {
      desktopSize: "480×300 px",
      mobileSize: "288×180 px",
      exportRec: "1280×800 px WebP editorial P1 (< 120 KB) o loop limpio 6–10 s",
      maxWeight: "WebP < 120 KB | MP4 < 2.5 MB",
      targetPath: "/public/media/savings-slide-02.webp",
    },
  },
  "savings-slide-03": {
    id: "savings-slide-03",
    type: "placeholder",
    aspectClass: "aspect-[16/10]",
    sizes: "(min-width: 1024px) 44vw, 86vw",
    priority: false,
    alt: "Experiencia móvil rápida pensada para cerrar compras desde el celular",
    label: "AHORRO · 03",
    spec: {
      desktopSize: "480×300 px",
      mobileSize: "288×180 px",
      exportRec: "1280×800 px WebP editorial P1 (< 120 KB) o loop limpio 6–10 s",
      maxWeight: "WebP < 120 KB | MP4 < 2.5 MB",
      targetPath: "/public/media/savings-slide-03.webp",
    },
  },
  "savings-slide-04": {
    id: "savings-slide-04",
    type: "placeholder",
    aspectClass: "aspect-[16/10]",
    sizes: "(min-width: 1024px) 44vw, 86vw",
    priority: false,
    alt: "Integración con la pasarela de pagos que prefieras sin comisiones extra",
    label: "AHORRO · 04",
    spec: {
      desktopSize: "480×300 px",
      mobileSize: "288×180 px",
      exportRec: "1280×800 px WebP editorial P1 (< 120 KB) o loop limpio 6–10 s",
      maxWeight: "WebP < 120 KB | MP4 < 2.5 MB",
      targetPath: "/public/media/savings-slide-04.webp",
    },
  },
};
