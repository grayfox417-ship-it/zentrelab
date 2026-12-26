export type MediaSlotId =
  | "hero-showcase"
  | "about-lab-static"
  | "about-lab-dynamic"
  | "demo-fwp24b"
  | "demo-forjax"
  | "spoke-dtc-hero"
  | "spoke-industrial-hero";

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
    type: "video",
    videoMp4: "/media/hero-showcase.mp4",
    videoReel: [
      { src: "/media/hero-showcase.mp4", label: "01 · Consola", gain: 0.62 },
      { src: "/media/hero-showcase-nodes.mp4", label: "02 · Nodos", gain: 1 },
    ],
    crossfadeSec: 1.1,
    switchAtSec: 8.65,
    poster: "/media/hero-showcase-poster.webp",
    aspectClass: "aspect-video",
    sizes: "(min-width: 1024px) 42vw, 100vw",
    priority: true,
    allowAudio: true,
    seamlessLoop: true,
    alt: "Reel dual Zentrelab: consola Zen activando cuatro nodos y recorrido macro iluminado en bucle continuo",
    label: "HERO · SHOWCASE 16:9",
    spec: {
      desktopSize: "480×270 px (aspect-video 16:9)",
      mobileSize: "335×188 px (aspect-video 16:9)",
      exportRec: "2× 1280×720 px (16:9, H.264 + AAC, cross-fade equal-power ~17.3 s)",
      maxWeight: "Clip 1 ~1.86 MB + Clip 2 ~2.81 MB lossless faststart | Poster 22.4 KB",
      targetPath: "/public/media/hero-showcase{,-nodes}.mp4",
    },
  },
  "about-lab-static": {
    id: "about-lab-static",
    type: "image",
    src: "/media/about-lab-static.webp",
    aspectClass: "aspect-[4/3]",
    sizes: "(min-width: 1024px) 44vw, 100vw",
    alt: "Fotografía editorial del laboratorio de ingeniería web Zentrelab",
    label: "NOSOTROS · ESTÁTICO 4:3",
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
    type: "image",
    src: "/media/about-lab-dynamic.webp",
    poster: "/media/about-lab-dynamic.webp",
    aspectClass: "aspect-[16/10]",
    sizes: "(min-width: 1024px) 44vw, 100vw",
    alt: "Recorrido dinámico del flujo de conversión y panel central de Zentrelab",
    label: "NOSOTROS · DINÁMICO 16:10",
    spec: {
      desktopSize: "520×325 px",
      mobileSize: "335×209 px",
      exportRec: "1280×800 px loop WebM VP9 + MP4 H.264 (6–12 s sin audio) o embed",
      maxWeight: "WebM < 2 MB | MP4 < 2.5 MB | Poster < 80 KB",
      targetPath: "/public/media/about-lab-dynamic.{webm,mp4,webp}",
    },
  },
  "demo-fwp24b": {
    id: "demo-fwp24b",
    type: "placeholder",
    aspectClass: "aspect-[16/10]",
    sizes: "(min-width: 768px) 48vw, 100vw",
    alt: "Captura o recorrido móvil del caso piloto fwp-24b",
    label: "DEMO 01 · fwp-24b",
    spec: {
      desktopSize: "560×350 px",
      mobileSize: "335×209 px",
      exportRec: "1280×800 px (WebP) o grabación limpia 6–12 s",
      maxWeight: "WebP < 120 KB | WebM < 2 MB",
      targetPath: "/public/media/demo-fwp24b.{webp,webm,mp4}",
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
    alt: "Recorrido vertical de producto físico y checkout embebido",
    label: "SPOKE DTC · VERTICAL 4:5",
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
    alt: "Servicios industriales B2B y operaciones en Antofagasta",
    label: "SPOKE B2B · INDUSTRIAL 16:10",
    spec: {
      desktopSize: "520×325 px",
      mobileSize: "335×209 px",
      exportRec: "1280×800 px WebP (foto industrial o loop terreno)",
      maxWeight: "WebP < 120 KB | WebM < 2 MB",
      targetPath: "/public/media/spoke-industrial-hero.{webp,webm,mp4}",
    },
  },
};
