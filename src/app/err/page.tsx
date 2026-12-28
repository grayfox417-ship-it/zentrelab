import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppIcon } from "@/components/SocialIcons";

export const metadata: Metadata = {
  title: "No se pudo completar el pago",
  robots: { index: false, follow: false },
};

export default async function ErrPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  const params = await searchParams;
  const reason = params.reason ? params.reason.slice(0, 180) : "";

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F2ED] text-[#111315]">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-5 py-16 sm:px-8">
        <div className="border border-[#111315] bg-white p-7 sm:p-10">
          <p className="inline-flex border border-[#D94E1F]/40 bg-[#D94E1F]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#B43B14]">
            Transacción rechazada
          </p>
          <h1 className="mt-4 font-bricolage text-3xl font-bold sm:text-4xl">
            No se generó ningún cargo.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#111315]/75">
            {reason ||
              "El emisor rechazó la transacción o hubo un corte de conexión. Puedes reintentar con otro medio de pago o coordinar tu reserva directamente por WhatsApp."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/#planes"
              className="inline-flex min-h-[48px] items-center bg-[#D94E1F] px-6 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#B83E16]"
            >
              Reintentar reserva →
            </Link>
            <Link
              href="/wa?msg=Hola%20Zentrelab,%20tuve%20un%20problema%20con%20el%20pago%20de%20la%20se%C3%B1a."
              prefetch={false}
              className="inline-flex min-h-[48px] items-center gap-2 border border-[#111315] px-5 font-mono text-xs uppercase tracking-wider hover:bg-[#EAE6DC]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Ayuda por WhatsApp ↗</span>
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
