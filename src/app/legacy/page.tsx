import type { Metadata } from "next";
import { HubClient } from "@/components/HubClient";

export const metadata: Metadata = {
  title: "Legacy · Versión anterior",
  description: "Respaldo congelado de la versión anterior del Hub principal de Zentrelab.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LegacyPage() {
  return <HubClient />;
}
