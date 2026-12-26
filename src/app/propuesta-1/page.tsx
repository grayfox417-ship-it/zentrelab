import type { Metadata } from "next";
import { Proposal1Client } from "@/components/proposals/Proposal1Client";

export const metadata: Metadata = {
  title: "Propuesta 1 · Editorial Mineral & Acero — Z-MEDIA",
};

export default function Propuesta1Page() {
  return <Proposal1Client />;
}
