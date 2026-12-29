import Link from "next/link";
import { SITE_CONFIG } from "@/config/oferta";

interface IconProps {
  className?: string;
  accent?: string;
}

/**
 * Íconos transversales de redes Zentrelab v2g:
 * contorno naranjo vibrante (#FF5A26) + núcleo blanco/negro de alto contraste.
 * En hover dentro de .group/social el contorno pasa a currentColor para invertir limpio sobre fondo naranjo.
 */
export function WhatsAppIcon({
  className = "h-5 w-5 shrink-0",
  accent = "#FF5A26",
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      data-social-icon="whatsapp"
    >
      <path
        d="M12 2.8C6.92 2.8 2.8 6.92 2.8 12c0 1.72.47 3.33 1.3 4.7L2.8 21.2l4.64-1.26A9.16 9.16 0 0 0 12 21.2c5.08 0 9.2-4.12 9.2-9.2S17.08 2.8 12 2.8Z"
        stroke={accent}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-colors duration-200 group-hover/social:stroke-current"
      />
      <path
        d="M9.4 8.75c-.22-.46-.45-.47-.68-.48h-.56c-.2 0-.52.08-.79.38-.27.3-1.03 1-.99 2.43.04 1.43 1.04 2.81 1.19 3.01.14.2 2.02 3.2 4.98 4.35 2.46.96 2.96.77 3.49.72.53-.05 1.72-.7 1.96-1.38.24-.68.24-1.26.17-1.38-.07-.12-.27-.19-.56-.34-.3-.15-1.72-.85-1.99-.95-.27-.1-.46-.15-.66.15-.19.3-.75.95-.92 1.14-.17.2-.34.22-.63.07-.3-.15-1.24-.46-2.37-1.46-.88-.78-1.47-1.74-1.64-2.04-.17-.3-.02-.46.13-.6.13-.13.3-.34.44-.52.15-.17.2-.3.3-.49.1-.2.05-.37-.02-.52-.08-.15-.63-1.58-.89-2.12Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function InstagramIcon({
  className = "h-5 w-5 shrink-0",
  accent = "#FF5A26",
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      data-social-icon="instagram"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke={accent}
        strokeWidth="2.1"
        className="transition-colors duration-200 group-hover/social:stroke-current"
      />
      <circle
        cx="12"
        cy="12"
        r="4.2"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      <circle
        cx="17.3"
        cy="6.7"
        r="1.35"
        fill={accent}
        className="transition-colors duration-200 group-hover/social:fill-current"
      />
    </svg>
  );
}

export function TikTokIcon({
  className = "h-5 w-5 shrink-0",
  accent = "#FF5A26",
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      data-social-icon="tiktok"
    >
      {/* Contorno cinético naranjo desplazado */}
      <path
        d="M15.4 3.4v11.1a4.2 4.2 0 1 1-3.35-4.12"
        stroke={accent}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-colors duration-200 group-hover/social:stroke-current"
      />
      <path
        d="M15.4 4.1c.9 2.35 2.75 3.9 5.1 4.2"
        stroke={accent}
        strokeWidth="2.2"
        strokeLinecap="round"
        className="transition-colors duration-200 group-hover/social:stroke-current"
      />
      {/* Trazo principal blanco/negro de alto contraste */}
      <path
        d="M13.9 4.2v11.1a4.2 4.2 0 1 1-3.35-4.12"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.9 4.9c.85 2.25 2.6 3.75 4.85 4.05"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function YouTubeIcon({
  className = "h-5 w-5 shrink-0",
  accent = "#FF5A26",
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      data-social-icon="youtube"
    >
      <rect
        x="2.4"
        y="4.8"
        width="19.2"
        height="14.4"
        rx="4"
        stroke={accent}
        strokeWidth="2.1"
        className="transition-colors duration-200 group-hover/social:stroke-current"
      />
      <path d="M10.1 8.85 16.1 12l-6 3.15V8.85Z" fill="currentColor" />
    </svg>
  );
}

interface SocialIconBarProps {
  variant?: "dark" | "light" | "mobile";
  className?: string;
  waPlan?: string;
}

export function SocialIconBar({
  variant = "dark",
  className = "",
  waPlan = "Redes Zentrelab",
}: SocialIconBarProps) {
  const isLight = variant === "light";
  const tileClass = isLight
    ? "group/social inline-flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-[#D94E1F] bg-white text-[#111315] shadow-[0_4px_14px_rgba(217,78,31,0.16)] transition-[transform,background-color,border-color,color,box-shadow] duration-200 hover:-translate-y-1 hover:scale-105 hover:border-[#FF5A26] hover:bg-[#FF5A26] hover:text-white hover:shadow-[0_0_22px_rgba(255,90,38,0.45)] motion-reduce:transform-none"
    : variant === "mobile"
    ? "group/social inline-flex h-12 w-12 items-center justify-center rounded-2xl border-[1.5px] border-[#FF5A26] bg-[#0B0D10] text-white shadow-[0_0_16px_rgba(255,90,38,0.28)] transition-[transform,background-color,color,box-shadow] duration-200 active:scale-95 active:bg-[#FF5A26] active:text-[#0B0D10] motion-reduce:transform-none"
    : "group/social inline-flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-[#FF5A26] bg-[#0B0D10] text-white shadow-[0_0_16px_rgba(255,90,38,0.26)] transition-[transform,background-color,color,box-shadow] duration-200 hover:-translate-y-1 hover:scale-105 hover:bg-[#FF5A26] hover:text-[#0B0D10] hover:shadow-[0_0_26px_rgba(255,90,38,0.58)] motion-reduce:transform-none";

  const iconAccent = isLight ? "#D94E1F" : "#FF5A26";
  const waHref = `/wa?src=prefiltro&plan=${encodeURIComponent(waPlan)}`;

  return (
    <div
      data-social-bar={variant}
      className={`inline-flex items-center gap-2.5 ${className}`}
      role="group"
      aria-label="Redes sociales de Zentrelab"
    >
      <Link
        href={waHref}
        prefetch={false}
        aria-label="WhatsApp Zentrelab"
        title="WhatsApp"
        className={tileClass}
      >
        <WhatsAppIcon className="h-[22px] w-[22px]" accent={iconAccent} />
      </Link>
      <a
        href={SITE_CONFIG.socials.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram Zentrelab"
        title="Instagram"
        className={tileClass}
      >
        <InstagramIcon className="h-[22px] w-[22px]" accent={iconAccent} />
      </a>
      <a
        href={SITE_CONFIG.socials.tiktok}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TikTok Zentrelab"
        title="TikTok"
        className={tileClass}
      >
        <TikTokIcon className="h-[22px] w-[22px]" accent={iconAccent} />
      </a>
      <a
        href={SITE_CONFIG.socials.youtube}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube Zentrelab"
        title="YouTube"
        className={tileClass}
      >
        <YouTubeIcon className="h-[22px] w-[22px]" accent={iconAccent} />
      </a>
    </div>
  );
}
