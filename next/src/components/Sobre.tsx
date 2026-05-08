import PhotoSlot from "./PhotoSlot";
import { Check } from "./icons";
export default function Sobre() {
  const items = [
    "Atendimento de qualidade.",
    "Seu corte não é apenas um corte.",
    "Ambiente agradavel.",
  ];
  return (
    <section id="sobre" className="relative py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 relative">
          <div className="grid grid-cols-2 gap-4">
            <PhotoSlot
              id="Foto"
              label="Cliente"
              src="/assets/FotoSobre1.jpg"
              className="rounded-2xl aspect-[3/4]"
            />
            <div className="space-y-4 mt-10">
              <PhotoSlot
                id="Foto2"
                label="Ambiente"
                src="/assets/FotoSobre2.jpg"
                className="rounded-2xl aspect-square"
              />
              <div className="rounded-2xl bg-gradient-to-br from-dust to-ink border border-white/5 p-5">
                <div className="font-display text-2xl text-gold italic leading-tight">
                  &ldquo;Mais que corte,<br />identidade.&rdquo;
                </div>
                <div className="hairline my-3" />
                <div className="text-[10px] uppercase tracking-[0.28em] text-bone/50">Viana Barber</div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <div className="text-[11px] uppercase tracking-[0.32em] text-gold mb-6">Sobre a casa</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
            Cuidado, presença <span className="italic text-gold">e identidade.</span>
          </h2>
          <div className="hairline my-8 max-w-md" />
          <p className="text-bone/75 leading-relaxed text-lg">
            A Viana Barber nasceu para entregar mais do que corte: entrega cuidado,
            presença e identidade. Cada atendimento é feito com atenção aos detalhes,
            respeitando o estilo de cada cliente e buscando um resultado limpo,
            moderno e bem finalizado.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-x-6 gap-y-4">
            {items.map((b) => (
              <div key={b} className="flex items-start gap-3">
                <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-gold/15 grid place-items-center text-gold">
                  <Check className="text-xs" />
                </span>
                <span className="text-bone/85">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
