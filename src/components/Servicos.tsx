import { BRAND, SERVICES } from "@/lib/data";
import { Arrow, serviceIconFor } from "./icons";

function serviceWhatsappUrl(service: (typeof SERVICES)[number]) {
  const price =
    service.price === "Consultar" ? "valor a consultar" : `R$ ${service.price}`;
  const message = `Olá, vim pelo site da Viana Barber e gostaria de agendar um horário para o serviço ${service.name} (${price}).`;

  return `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;
}

export default function Servicos() {
  return (
    <section id="servicos" className="relative py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div>
            <div className="text-[11px] uppercase tracking-[0.32em] text-gold mb-4">Serviços</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
              O que entregamos <span className="italic text-gold">na cadeira.</span>
            </h2>
          </div>
          <p className="text-bone/60 max-w-md leading-relaxed">
            Cada serviço pensado para um resultado limpo, moderno e bem finalizado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((s) => (
            <article key={s.name}
                     className="group relative rounded-3xl bg-smoke/60 border border-white/8 p-7 hover:border-gold/40 hover:bg-smoke transition">
              <div className="flex items-start justify-between">
                <div className="h-12 w-12 rounded-full border border-gold/30 grid place-items-center text-xl">
                  {serviceIconFor(s.icon)}
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-[0.28em] text-bone/45">A partir de</div>
                  <div className="font-display text-xl text-gold">
                    {s.price === "Consultar" ? "Consultar" : `R$ ${s.price}`}
                  </div>
                </div>
              </div>
              <h3 className="font-display text-2xl mt-6">{s.name}</h3>
              <div className="hairline my-4 max-w-[40px]" />
              <p className="text-bone/65 text-sm leading-relaxed">{s.desc}</p>

              <a href={serviceWhatsappUrl(s)} target="_blank" rel="noreferrer"
                 className="mt-6 inline-flex items-center gap-2 text-sm text-bone/70 group-hover:text-gold transition">
                Agendar <Arrow className="transition group-hover:translate-x-1" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
