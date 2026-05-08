import { BRAND } from "@/lib/data";
import { Whatsapp } from "./icons";

export default function CTAStrip() {
  return (
    <section className="relative py-20 bg-gradient-to-b from-ink to-smoke/60 border-y border-white/8">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 text-center">
        <p className="font-display text-3xl sm:text-5xl leading-tight max-w-3xl mx-auto">
          &ldquo;Seu estilo <span className="italic text-gold">merece atenção.</span>&rdquo;
        </p>
        <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer"
           className="btn-gold mt-10 inline-flex items-center gap-3 h-14 px-7 rounded-full bg-gold text-ink font-semibold tracking-wide hover:bg-goldLite transition">
          <Whatsapp className="text-xl" /> Agendar meu horário
        </a>
      </div>
    </section>
  );
}
