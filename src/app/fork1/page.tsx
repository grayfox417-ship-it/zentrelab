import type { Metadata } from "next";
import { Fork1HubClient } from "@/components/fork1/Fork1HubClient";

export const metadata: Metadata = {
  title: "Fork 1 · Versión técnica (8/10)",
  description: "Respaldo interno de la redacción técnica original de Zentrelab.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Fork1Page() {
  return <Fork1HubClient />;
}
