import type { Metadata } from "next";
import { MobilePreviewClient } from "@/components/MobilePreviewClient";

export const metadata: Metadata = {
  title: "Vista móvil · Prueba",
  description: "Prototipo móvil tipo app de Zentrelab",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MobilePreviewPage() {
  return <MobilePreviewClient />;
}
