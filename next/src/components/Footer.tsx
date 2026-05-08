import Image from "next/image";
import { BRAND } from "@/lib/data";
import { Instagram, Whatsapp } from "./icons";

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-10 border-t border-white/8 bg-smoke/30">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-3 gap-10 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <Image src="/assets/logo-viana-barber.png" alt="" width={48} height={48} unoptimized className="h-12 w-12 object-contain" />
              <div>
                <div className="font-display text-xl">Viana <span className="text-gold">Barber</span></div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-bone/45">Barbearia</div>
              </div>
            </div>
            <p className="text-bone/55 text-sm leading-relaxed max-w-xs italic font-serif">
              &ldquo;Mais que corte, identidade.&rdquo;
            </p>
          </div>

          <div>
            <div className="text-[11px] uppercase tracking-[0.32em] text-gold mb-4">Visite</div>
            <div className="space-y-2 text-bone/70 text-sm font-mono">
              <div>{BRAND.address}</div>
              <div>{BRAND.hours}</div>
              <a href={BRAND.whatsappUrl} className="block hover:text-gold">{BRAND.phone}</a>
            </div>
          </div>

          <div>
            <div className="text-[11px] uppercase tracking-[0.32em] text-gold mb-4">Siga-nos</div>
            <div className="flex gap-3">
              <a href={BRAND.instagram} target="_blank" rel="noreferrer"
                 className="h-11 w-11 rounded-full border border-white/15 grid place-items-center hover:border-gold hover:text-gold transition">
                <Instagram />
              </a>
              <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer"
                 className="h-11 w-11 rounded-full border border-white/15 grid place-items-center hover:border-gold hover:text-gold transition">
                <Whatsapp />
              </a>
            </div>
          </div>
        </div>

        <div className="hairline mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-bone/45">
          <div>© {new Date().getFullYear()} Viana Barber · Todos os direitos reservados.</div>
          <div className="font-serif italic">Precisão no corte. Presença no visual.</div>
        </div>
      </div>
    </footer>
  );
}
