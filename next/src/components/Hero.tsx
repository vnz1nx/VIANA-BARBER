import Image from "next/image";
import { BRAND } from "@/lib/data";
import { Whatsapp, Arrow } from "./icons";
import PhotoSlot from "./PhotoSlot";

export default function Hero() {
  return (
    <section id="top" className="relative grain overflow-hidden pt-28 lg:pt-32 pb-20">
      <div className="absolute -top-40 -right-40 w-[640px] h-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(200,162,91,0.18),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(200,162,91,0.08),transparent_60%)] pointer-events-none" />

      <svg viewBox="0 0 600 600" aria-hidden className="absolute -left-20 top-1/2 -translate-y-1/2 w-[420px] opacity-[0.06] hidden lg:block">
        <g fill="none" stroke="#c8a25b" strokeWidth="1">
          <circle cx="120" cy="120" r="60" />
          <circle cx="120" cy="480" r="60" />
          <path d="M165 165 L 580 580 M165 435 L 580 20" />
        </g>
      </svg>

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-gold/90 mb-7">
            <span className="h-px w-10 bg-gold/60" />
            Viana Barber · Barbearia
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-[92px] leading-[0.96] tracking-tight">
            Seu corte<br />
            <span className="italic font-normal">fala antes</span><br />
            de <span className="text-gold">você.</span>
          </h1>

          <p className="mt-8 text-bone/70 text-lg max-w-[540px] leading-relaxed">
            Na Viana Barber, cada detalhe é pensado para valorizar sua identidade,
            seu estilo e sua presença.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer"
               className="btn-gold inline-flex items-center gap-3 h-14 px-7 rounded-full bg-gold text-ink font-semibold tracking-wide hover:bg-goldLite transition">
              <Whatsapp className="text-xl" /> Agendar meu horário
            </a>
            <a href="#servicos"
               className="inline-flex items-center gap-2 h-14 px-6 rounded-full border border-white/15 text-bone hover:border-gold hover:text-gold transition tracking-wide">
              Ver cortes e serviços <Arrow />
            </a>
          </div>

          <div className="mt-14 flex items-center gap-4 text-[12px] uppercase tracking-[0.28em] text-bone/55">
            <span className="h-px flex-1 bg-white/10 max-w-[80px]" />
            Precisão no corte · Presença no visual
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[200px_200px_24px_24px] border border-gold/30" />
            <div className="arch photo-frame aspect-[4/5] relative overflow-hidden ring-1 ring-white/10">
              <PhotoSlot id="FOTO_REAL"
              src="/assets/VianaPApel.jpeg"
               label="Ambiente · Cliente" className="
               absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <Image src="/assets/logo-viana-barber.png" alt="" width={56} height={56}
                       unoptimized className="h-14 w-14 object-contain" />
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-gold">Atendimento</div>
                  <div className="font-display text-bone">Hora marcada</div>
                </div>
              </div>
            </div>
            <div className="absolute -left-6 top-12 hidden sm:flex items-center gap-3 bg-smoke border border-white/10 rounded-full px-5 py-3 shadow-2xl">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm">Aceitando agendamentos</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
