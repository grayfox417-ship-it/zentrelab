import type { Metadata } from "next";
import { Proposal2Client } from "@/components/proposals/Proposal2Client";

export const metadata: Metadata = {
  title: "Propuesta 2 · Obsidiana & Voltaje DTC — Z-MEDIA",
};

export default function Propuesta2Page() {
  return <Proposal2Client />;
}
