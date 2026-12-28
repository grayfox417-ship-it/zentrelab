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
  fadeToBlackLoop?: boolean;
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
    type: "video",
    videoMp4: "/media/hero-main.mp4",
    poster: "/media/hero-main-poster.webp",
    aspectClass: "aspect-video",
    sizes: "(min-width: 1280px) 696px, (min-width: 1024px) 58vw, 100vw",
    priority: true,
    allowAudio: false,
    seamlessLoop: true,
    fadeToBlackLoop: true,
    alt: "Consola Zentrelab conectada a cuatro nodos ópticos con tarjetas Carga < 1s, Checkout directo y Sin arriendo mensual",
    label: "HERO · SHOWCASE",
    spec: {
      desktopSize: "696×392 px (aspect-video 16:9)",
      mobileSize: "335×188 px (aspect-video 16:9)",
      exportRec: "1280×720 px MP4 H.264 lossless faststart (loop 10 s) + poster WebP",
      maxWeight: "MP4 1.72 MB lossless faststart | Poster 60.3 KB",
      targetPath: "/public/media/hero-main.mp4",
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
      { src: "/media/about-lab-console.mp4", label: "01 · Tu central", gain: 0.62 },
      { src: "/media/about-lab-nodes.mp4", label: "02 · Flujo de ventas", gain: 1 },
    ],
    crossfadeSec: 1.1,
    switchAtSec: 8.65,
    poster: "/media/about-lab-reel-poster.webp",
    aspectClass: "aspect-video lg:aspect-[2/1]",
    sizes: "(min-width: 1280px) 1088px, (min-width: 640px) 92vw, 100vw",
    priority: false,
    allowAudio: true,
    seamlessLoop: true,
    alt: "Reel dual Zentrelab: consola Zen activando cuatro nodos y recorrido macro iluminado en bucle continuo",
    label: "REEL · ZENTRELAB",
    spec: {
      desktopSize: "1088×544 px (aspect-[2/1])",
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
    type: "image",
    src: "/media/demo-forjax.webp",
    aspectClass: "aspect-[16/10]",
    sizes: "(min-width: 768px) 48vw, 100vw",
    alt: "Taller metalmecánico y estructuras de acero soldadas para servicios industriales FORJAX en Antofagasta",
    label: "DEMO 02 · FORJAX",
    spec: {
      desktopSize: "560×350 px",
      mobileSize: "335×209 px",
      exportRec: "1280×800 px WebP editorial (< 120 KB)",
      maxWeight: "WebP 107.7 KB",
      targetPath: "/public/media/demo-forjax.webp",
    },
  },
  "spoke-dtc-hero": {
    id: "spoke-dtc-hero",
    type: "video",
    videoMp4: "/media/hero-showcase.mp4",
    poster: "/media/hero-showcase-poster.webp",
    aspectClass: "aspect-[9/14]",
    sizes: "(min-width: 1024px) 360px, 90vw",
    priority: true,
    allowAudio: false,
    seamlessLoop: true,
    alt: "Flujo de venta directa Zentrelab en video vertical: botón Comprar ahora conectado a Pago aprobado",
    label: "TIENDAS ONLINE",
    spec: {
      desktopSize: "360×560 px (aspect-[9/14])",
      mobileSize: "335×521 px (aspect-[9/14])",
      exportRec: "720×1280 px vertical (H.264, loop 10 s lossless faststart + poster WebP)",
      maxWeight: "MP4 2.33 MB lossless faststart | Poster 27.9 KB",
      targetPath: "/public/media/hero-showcase.mp4",
    },
  },
  "spoke-industrial-hero": {
    id: "spoke-industrial-hero",
    type: "video",
    videoMp4: "/media/spoke-industrial-hero.mp4",
    poster: "/media/spoke-industrial-hero-poster.webp",
    aspectClass: "aspect-[16/10]",
    sizes: "(min-width: 1024px) 44vw, 100vw",
    priority: true,
    allowAudio: false,
    seamlessLoop: true,
    alt: "Transición visual desde panel de control industrial hasta red de tuberías y válvulas en el desierto de Atacama",
    label: "SERVICIOS PARA EMPRESAS",
    spec: {
      desktopSize: "520×325 px",
      mobileSize: "335×209 px",
      exportRec: "1280×720 px (H.264, loop 10 s lossless faststart + poster WebP)",
      maxWeight: "MP4 2.70 MB lossless faststart | Poster 96.0 KB",
      targetPath: "/public/media/spoke-industrial-hero.mp4",
    },
  },
  "savings-slide-01": {
    id: "savings-slide-01",
    type: "image",
    src: "/media/savings-slide-01.webp",
    aspectClass: "aspect-[16/10]",
    sizes: "(min-width: 1024px) 44vw, 86vw",
    priority: false,
    alt: "Bloque editorial Sin arriendo mensual junto a escalera de bloques representando reducción de costos fijos",
    label: "AHORRO · 01",
    spec: {
      desktopSize: "480×300 px",
      mobileSize: "288×180 px",
      exportRec: "1280×800 px WebP editorial P1 (< 120 KB)",
      maxWeight: "WebP 54.9 KB",
      targetPath: "/public/media/savings-slide-01.webp",
    },
  },
  "savings-slide-02": {
    id: "savings-slide-02",
    type: "image",
    src: "/media/savings-slide-02.webp",
    aspectClass: "aspect-[16/10]",
    sizes: "(min-width: 1024px) 44vw, 86vw",
    priority: false,
    alt: "Panel de control total con curva de resultados y módulos de administración",
    label: "AHORRO · 02",
    spec: {
      desktopSize: "480×300 px",
      mobileSize: "288×180 px",
      exportRec: "1280×800 px WebP editorial P1 (< 120 KB)",
      maxWeight: "WebP 41.4 KB",
      targetPath: "/public/media/savings-slide-02.webp",
    },
  },
  "savings-slide-03": {
    id: "savings-slide-03",
    type: "image",
    src: "/media/savings-slide-03.webp",
    aspectClass: "aspect-[16/10]",
    sizes: "(min-width: 1024px) 44vw, 86vw",
    priority: false,
    alt: "Medidor de carga instantánea impulsando rendimiento móvil",
    label: "AHORRO · 03",
    spec: {
      desktopSize: "480×300 px",
      mobileSize: "288×180 px",
      exportRec: "1280×800 px WebP editorial P1 (< 120 KB)",
      maxWeight: "WebP 38.6 KB",
      targetPath: "/public/media/savings-slide-03.webp",
    },
  },
  "savings-slide-04": {
    id: "savings-slide-04",
    type: "image",
    src: "/media/savings-slide-04.webp",
    aspectClass: "aspect-[16/10]",
    sizes: "(min-width: 1024px) 44vw, 86vw",
    priority: false,
    alt: "Pieza de checkout directo con confirmación aprobada sobre superficie editorial",
    label: "AHORRO · 04",
    spec: {
      desktopSize: "480×300 px",
      mobileSize: "288×180 px",
      exportRec: "1280×800 px WebP editorial P1 (< 120 KB)",
      maxWeight: "WebP 58.8 KB",
      targetPath: "/public/media/savings-slide-04.webp",
    },
  },
};
