import { BRAND, PLANS } from "@/lib/data";
import { Arrow, Check, Crown, Scissor, Sparkle } from "./icons";

function planIcon(name: string, highlight: boolean) {
  const cls = highlight ? "" : "";
  if (name.includes("Premium"))  return <Crown   className={cls} />;
  if (name.includes("Completo")) return <Sparkle className={cls} />;
  return <Scissor className={cls} />;
}

function planWhatsappUrl(plan: (typeof PLANS)[number]) {
  const message = `Olá, vim pelo site da Viana Barber e escolhi o ${plan.name} de R$ ${plan.price}${plan.cadence}. Gostaria de saber como contratar.`;

  return `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;
}

export default function Planos() {
  return (
    <section id="planos" className="relative py-28 bg-smoke/40">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-[11px] uppercase tracking-[0.32em] text-gold mb-4">Planos mensais</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
            Estilo todo mês,<br /><span className="italic text-gold">sem complicação.</span>
          </h2>
          <p className="mt-6 text-bone/60 leading-relaxed">
            Quem se cuida com frequência merece um plano. Consulte a disponibilidade pelo WhatsApp.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {PLANS.map((p) => (
            <div key={p.name}
                 className={`plan relative rounded-3xl p-7 border ${p.highlight ? "bg-gradient-to-b from-[#1a1612] to-ink border-gold/40" : "bg-ink/60 border-white/8"}`}>
              {p.tag && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gold text-ink text-[10px] uppercase tracking-[0.3em] font-bold">
                  {p.tag}
                </div>
              )}
              <div className="flex items-center gap-3 mb-5">
                <div className={`h-10 w-10 rounded-full grid place-items-center ${p.highlight ? "bg-gold text-ink" : "bg-dust text-gold"}`}>
                  {planIcon(p.name, p.highlight)}
                </div>
                <div className="font-display text-xl">{p.name}</div>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-bone/60 text-sm mb-1">R$</span>
                <span className="font-display text-5xl">{p.price}</span>
                <span className="text-bone/55 text-sm">{p.cadence}</span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-bone/40 mt-1">Consultar disponibilidade</div>

              <div className="hairline my-6" />

              <ul className="space-y-3">
                {p.items.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-sm text-bone/80">
                    <span className={`mt-0.5 h-5 w-5 shrink-0 rounded-full grid place-items-center ${p.highlight ? "bg-gold/20 text-gold" : "bg-white/5 text-gold"}`}>
                      <Check className="text-xs" />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>

              <a href={planWhatsappUrl(p)} target="_blank" rel="noreferrer"
                 className={`mt-7 inline-flex w-full items-center justify-center gap-2 h-12 rounded-full font-semibold text-sm tracking-wide transition
                   ${p.highlight ? "bg-gold text-ink hover:bg-goldLite" : "border border-white/15 text-bone hover:border-gold hover:text-gold"}`}>
                Quero esse plano <Arrow />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
