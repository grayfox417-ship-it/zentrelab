import type { Metadata } from "next";
import { SpokeClient } from "@/components/SpokeClient";

export const metadata: Metadata = {
  title: "Servicios Industriales & B2B",
  description:
    "Carpetas corporativas interactivas para empresas industriales, minería y servicios B2B en Antofagasta y todo Chile.",
};

export default function ServiciosIndustrialesPage() {
  return <SpokeClient slug="servicios-industriales" />;
}
