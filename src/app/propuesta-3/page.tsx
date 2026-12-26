import type { Metadata } from "next";
import { Proposal3Client } from "@/components/proposals/Proposal3Client";

export const metadata: Metadata = {
  title: "Propuesta 3 · Boutique Editorial & Tinta — Z-MEDIA",
};

export default function Propuesta3Page() {
  return <Proposal3Client />;
}
