import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { getPlanById, isValidPlanId, formatClp } from "@/config/oferta";

export const metadata: Metadata = {
  title: "Reserva confirmada",
  robots: { index: false, follow: false },
};

export default async function OkPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string; order?: string }>;
}) {
  const params = await searchParams;
  const plan = isValidPlanId(params.plan) ? getPlanById(params.plan) : null;
  const orderId = params.order ? params.order.slice(0, 64) : "";

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F2ED] text-[#111315]">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-5 py-16 sm:px-8">
        <div className="border border-[#111315] bg-white p-7 sm:p-10">
          <p className="inline-flex border border-[#1B4332]/30 bg-[#1B4332]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#122620]">
            Pago aprobado
          </p>
          <h1 className="mt-4 font-bricolage text-3xl font-bold sm:text-4xl">
            Tu Cupo Fundador quedó reservado.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#111315]/75">
            Enviamos un correo de respaldo con los detalles de tu orden. Dentro de 24 horas hábiles te contactaremos para coordinar el levantamiento de material y kickoff.
          </p>
          {plan || orderId ? (
            <dl className="mt-6 space-y-2 border-y border-[#DCD8CE] py-4 font-mono text-xs">
              {plan ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-[#111315]/60">Plan</dt>
                  <dd className="font-semibold">
                    {plan.name} ({formatClp(plan.depositClp ?? plan.founderPriceClp)})
                  </dd>
                </div>
              ) : null}
              {orderId ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-[#111315]/60">N° de orden</dt>
                  <dd className="font-semibold">{orderId}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/wa?msg=Hola%20Zentrelab,%20acabo%20de%20reservar%20mi%20Cupo%20Fundador."
              prefetch={false}
              className="inline-flex min-h-[48px] items-center gap-2 bg-[#D94E1F] px-6 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#B83E16]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" accent="currentColor" />
              <span>Coordinar por WhatsApp ↗</span>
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
