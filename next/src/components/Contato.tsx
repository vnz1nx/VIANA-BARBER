import Image from "next/image";
import { BRAND } from "@/lib/data";
import { Arrow, Clock, Instagram, Pin, Whatsapp } from "./icons";

export default function Contato() {
  return (
    <section id="contato" className="relative py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12">
        <div>
          <div className="text-[11px] uppercase tracking-[0.32em] text-gold mb-4">Visite a barbearia</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
            Cadeira aberta,<br /><span className="italic text-gold">papo bom.</span>
          </h2>
          <p className="mt-6 text-bone/60 leading-relaxed max-w-md">
            Agende seu horário pelo WhatsApp ou siga a barbearia no Instagram para
            acompanhar os cortes da semana.
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full border border-gold/40 grid place-items-center text-gold"><Pin /></div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.28em] text-bone/50">Endereço</div>
                <div className="text-bone mt-1 font-mono text-sm">{BRAND.address}</div>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full border border-gold/40 grid place-items-center text-gold"><Clock /></div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.28em] text-bone/50">Horário</div>
                <div className="text-bone mt-1 font-mono text-sm">{BRAND.hours}</div>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full border border-gold/40 grid place-items-center text-gold"><Whatsapp /></div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.28em] text-bone/50">WhatsApp</div>
                <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer"
                   className="text-bone hover:text-gold transition mt-1 block font-mono text-sm">{BRAND.phone}</a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full border border-gold/40 grid place-items-center text-gold"><Instagram /></div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.28em] text-bone/50">Instagram</div>
                <a href={BRAND.instagram} target="_blank" rel="noreferrer"
                   className="text-bone hover:text-gold transition mt-1 block">{BRAND.instagramHandle}</a>
              </div>
            </li>
          </ul>

          <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer"
             className="btn-gold mt-10 inline-flex items-center gap-3 h-14 px-7 rounded-full bg-gold text-ink font-semibold tracking-wide hover:bg-goldLite transition">
            <Whatsapp className="text-xl" /> Falar pelo WhatsApp
          </a>
        </div>

        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[5/6] bg-gradient-to-br from-[#0e0c0a] to-[#1a1410]">
            <svg viewBox="0 0 400 480" aria-hidden className="absolute inset-0 w-full h-full">
              <g fill="none" stroke="#c8a25b" strokeOpacity=".22">
                <path d="M-20 120 Q 200 20, 420 140" />
                <path d="M-20 200 Q 200 100, 420 220" />
                <path d="M-20 360 Q 200 260, 420 380" strokeOpacity=".15" />
                <path d="M-20 440 Q 200 340, 420 460" strokeOpacity=".10" />
              </g>
              <g transform="translate(200 240)">
                <circle r="84" fill="none" stroke="#c8a25b" strokeOpacity=".35" />
                <circle r="62" fill="#c8a25b" fillOpacity=".07" />
                <text x="0" y="22" textAnchor="middle" fontFamily="Playfair Display, serif"
                      fontStyle="italic" fontSize="70" fill="#c8a25b">V</text>
              </g>
            </svg>
            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 bg-ink/85 backdrop-blur border border-white/10 rounded-2xl p-4">
              <Image src="/assets/logo-viana-barber.png" alt="" width={48} height={48} unoptimized className="h-12 w-12 object-contain" />
              <div className="leading-tight flex-1 min-w-0">
                <div className="font-display text-lg">Viana Barber</div>
                <div className="text-[11px] text-bone/55 truncate">{BRAND.instagramHandle}</div>
              </div>
              <a href={BRAND.instagram} target="_blank" rel="noreferrer"
                 className="h-10 w-10 rounded-full border border-white/15 grid place-items-center text-bone hover:text-gold hover:border-gold transition">
                <Arrow />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
