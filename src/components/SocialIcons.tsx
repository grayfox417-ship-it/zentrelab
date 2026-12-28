import Link from "next/link";
import { SITE_CONFIG } from "@/config/oferta";

interface IconProps {
  className?: string;
  accent?: string;
}

/**
 * Íconos de redes en lenguaje geométrico Zentrelab P1:
 * trazos precisos (stroke 1.75, remates técnicos) + micro-acento #D94E1F.
 */
export function WhatsAppIcon({
  className = "h-4 w-4 shrink-0",
  accent = "#D94E1F",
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
        d="M12 3.25C7.17 3.25 3.25 7.17 3.25 12c0 1.66.46 3.21 1.27 4.54L3.25 20.75l4.38-1.21A8.71 8.71 0 0 0 12 20.75c4.83 0 8.75-3.92 8.75-8.75S16.83 3.25 12 3.25Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M9.35 8.85c-.22-.46-.45-.47-.68-.48h-.56c-.2 0-.52.08-.79.38-.27.3-1.03 1-.99 2.43.04 1.43 1.04 2.81 1.19 3.01.14.2 2.02 3.2 4.98 4.35 2.46.96 2.96.77 3.49.72.53-.05 1.72-.7 1.96-1.38.24-.68.24-1.26.17-1.38-.07-.12-.27-.19-.56-.34-.3-.15-1.72-.85-1.99-.95-.27-.1-.46-.15-.66.15-.19.3-.75.95-.92 1.14-.17.2-.34.22-.63.07-.3-.15-1.24-.46-2.37-1.46-.88-.78-1.47-1.74-1.64-2.04-.17-.3-.02-.46.13-.6.13-.13.3-.34.44-.52.15-.17.2-.3.3-.49.1-.2.05-.37-.02-.52-.08-.15-.63-1.58-.89-2.12Z"
        fill="currentColor"
      />
      <circle cx="17.8" cy="6.2" r="2.1" fill={accent} />
    </svg>
  );
}

export function InstagramIcon({
  className = "h-4 w-4 shrink-0",
  accent = "#D94E1F",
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
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="17.25" cy="6.75" r="1.45" fill={accent} />
    </svg>
  );
}

export function TikTokIcon({
  className = "h-4 w-4 shrink-0",
  accent = "#D94E1F",
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      data-social-icon="tiktok"
    >
      <path
        d="M14.5 3.5v11.1a3.9 3.9 0 1 1-3.1-3.82"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M14.5 4.25c.75 2.4 2.55 3.95 5 4.25"
        stroke={accent}
        strokeWidth="2"
        strokeLinecap="square"
      />
      <circle cx="10.6" cy="14.6" r="1.15" fill={accent} />
    </svg>
  );
}

export function YouTubeIcon({
  className = "h-4 w-4 shrink-0",
  accent = "#D94E1F",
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
        x="2.75"
        y="5.25"
        width="18.5"
        height="13.5"
        rx="3.2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M10.25 9.25 15.75 12l-5.5 2.75V9.25Z" fill={accent} />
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
    ? "inline-flex h-10 w-10 items-center justify-center border border-[#CFC9BC] bg-white text-[#111315] transition-[transform,border-color,background-color,color] duration-200 hover:-translate-y-0.5 hover:border-[#D94E1F] hover:bg-[#111315] hover:text-[#F4F2ED]"
    : variant === "mobile"
    ? "inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#F4F2ED] transition-colors active:border-[#D94E1F] active:bg-white/15"
    : "inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-white/[0.04] text-[#F4F2ED] transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[#D94E1F] hover:bg-white/10";

  const waHref = `/wa?src=prefiltro&plan=${encodeURIComponent(waPlan)}`;

  return (
    <div
      data-social-bar={variant}
      className={`inline-flex items-center gap-2 ${className}`}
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
        <WhatsAppIcon className="h-[18px] w-[18px]" />
      </Link>
      <a
        href={SITE_CONFIG.socials.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram Zentrelab"
        title="Instagram"
        className={tileClass}
      >
        <InstagramIcon className="h-[18px] w-[18px]" />
      </a>
      <a
        href={SITE_CONFIG.socials.tiktok}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TikTok Zentrelab"
        title="TikTok"
        className={tileClass}
      >
        <TikTokIcon className="h-[18px] w-[18px]" />
      </a>
      <a
        href={SITE_CONFIG.socials.youtube}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube Zentrelab"
        title="YouTube"
        className={tileClass}
      >
        <YouTubeIcon className="h-[18px] w-[18px]" />
      </a>
    </div>
  );
}
