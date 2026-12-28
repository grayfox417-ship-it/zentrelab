import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppIcon } from "@/components/SocialIcons";

export const metadata: Metadata = {
  title: "Pago pendiente",
  robots: { index: false, follow: false },
};

export default async function PendPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const params = await searchParams;
  const orderId = params.order ? params.order.slice(0, 64) : "";

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F2ED] text-[#111315]">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-5 py-16 sm:px-8">
        <div className="border border-[#111315] bg-white p-7 sm:p-10">
          <p className="inline-flex border border-[#C58B3B]/40 bg-[#C58B3B]/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#7A541C]">
            En revisión bancaria
          </p>
          <h1 className="mt-4 font-bricolage text-3xl font-bold sm:text-4xl">
            Tu pago quedó pendiente de confirmación.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#111315]/75">
            Apenas el banco o Mercado Pago confirme la operación te avisaremos automáticamente por correo electrónico. No realices un segundo cobro mientras se resuelve.
          </p>
          {orderId ? (
            <p className="mt-5 border-y border-[#DCD8CE] py-3 font-mono text-xs">
              Referencia: <strong>{orderId}</strong>
            </p>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/wa?msg=Hola%20Zentrelab,%20mi%20reserva%20qued%C3%B3%20en%20estado%20pendiente."
              prefetch={false}
              className="inline-flex min-h-[48px] items-center gap-2 bg-[#111315] px-6 font-mono text-xs font-semibold uppercase tracking-wider text-[#F4F2ED] hover:bg-[#D94E1F]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Consultar estado ↗</span>
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-[48px] items-center border border-[#111315] px-5 font-mono text-xs uppercase tracking-wider hover:bg-[#EAE6DC]"
            >
              Volver al inicio
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
