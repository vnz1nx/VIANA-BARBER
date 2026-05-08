/* ============================================================
   Section components — Viana Barber landing page
   ============================================================ */
const { useState, useEffect } = React;

/* ---------- shared: photo placeholder for empty gallery slots ---------- */
function PhotoSlot({ id, label, className = "" }) {
  return (
    <div className={`relative overflow-hidden bg-[linear-gradient(135deg,#15110d,#0a0907)] ${className}`}>
      {/* hairlines */}
      <div className="absolute inset-0">
        <div className="absolute inset-x-0 top-1/2 h-px bg-gold/15" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-gold/15" />
      </div>
      {/* monogram */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="font-display text-bone/15 text-7xl italic select-none">V</div>
      </div>
      {/* tag */}
      <div className="absolute top-3 left-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-gold/80">
        <span className="h-1.5 w-1.5 rounded-full bg-gold/70" />
        {id}
      </div>
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-bone/45">
        <span>{label}</span>
        <span className="flex items-center gap-1.5"><Icon.Camera className="text-xs" /> Foto real</span>
      </div>
    </div>
  );
}

/* ---------------- NAV ---------------- */
function Nav({ setOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["Sobre",     "#sobre"],
    ["Estilo",    "#estilo"],
    ["Serviços",  "#servicos"],
    ["Planos",    "#planos"],
    ["Galeria",   "#galeria"],
    ["Contato",   "#contato"],
  ];

  return (
    <header className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${scrolled ? "backdrop-blur-md bg-ink/85 border-b border-white/5" : "bg-transparent"}`}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        {/* 🔧 Logo oficial — não trocar a menos que receba arquivo novo */}
        <a href="#top" className="flex items-center gap-3 group">
          <img src="assets/logo-viana-barber.png" alt="Viana Barber" className="h-12 w-12 rounded-full object-cover ring-1 ring-white/10 group-hover:ring-gold/60 transition" />
          <div className="leading-tight hidden sm:block">
            <div className="font-display text-bone text-lg tracking-wide">Viana <span className="text-gold">Barber</span></div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-bone/50">Barbearia</div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="nav-link text-[12px] uppercase tracking-[0.22em] text-bone/80 hover:text-bone">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer"
             className="btn-gold hidden md:inline-flex items-center gap-2 px-5 h-11 rounded-full bg-gold text-ink font-semibold text-sm tracking-wide hover:bg-goldLite transition">
            <Icon.Whatsapp /> Agendar
          </a>
          <button onClick={() => setOpen(true)} className="lg:hidden h-11 w-11 rounded-full border border-white/15 text-bone grid place-items-center">
            <Icon.Menu />
          </button>
        </div>
      </div>
    </header>
  );
}

function MobileMenu({ open, setOpen }) {
  const links = [
    ["Sobre",     "#sobre"],
    ["Estilo",    "#estilo"],
    ["Serviços",  "#servicos"],
    ["Planos",    "#planos"],
    ["Galeria",   "#galeria"],
    ["Contato",   "#contato"],
  ];
  return (
    <div className={`fixed inset-0 z-50 lg:hidden transition ${open ? "" : "pointer-events-none"}`}>
      <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-ink/80 backdrop-blur-md transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} />
      <aside className={`absolute right-0 top-0 h-full w-[86%] max-w-sm bg-smoke border-l border-white/10 p-7 flex flex-col transition-transform duration-500 ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <img src="assets/logo-viana-barber.png" alt="" className="h-10 w-10 rounded-full" />
            <span className="font-display text-lg">Viana <span className="text-gold">Barber</span></span>
          </div>
          <button onClick={() => setOpen(false)} className="h-10 w-10 rounded-full border border-white/15 grid place-items-center"><Icon.Close /></button>
        </div>
        <nav className="flex flex-col gap-1">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}
               className="font-display text-3xl py-3 border-b border-white/5 hover:text-gold transition">
              {label}
            </a>
          ))}
        </nav>
        <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer"
           className="mt-auto btn-gold inline-flex items-center justify-center gap-2 h-14 rounded-full bg-gold text-ink font-semibold tracking-wide">
          <Icon.Whatsapp /> Agendar meu horário
        </a>
      </aside>
    </div>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section id="top" className="relative grain overflow-hidden pt-28 lg:pt-32 pb-20">
      {/* decorative glow */}
      <div className="absolute -top-40 -right-40 w-[640px] h-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(200,162,91,0.18),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(200,162,91,0.08),transparent_60%)] pointer-events-none" />

      {/* faint scissor SVG */}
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
            Seu corte<br/>
            <span className="italic font-normal">fala antes</span><br/>
            de <span className="text-gold">você.</span>
          </h1>

          <p className="mt-8 text-bone/70 text-lg max-w-[540px] leading-relaxed">
            Na Viana Barber, cada detalhe é pensado para valorizar sua
            identidade, seu estilo e sua presença.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer"
               className="btn-gold inline-flex items-center gap-3 h-14 px-7 rounded-full bg-gold text-ink font-semibold tracking-wide hover:bg-goldLite transition">
              <Icon.Whatsapp className="text-xl" /> Agendar meu horário
            </a>
            <a href="#servicos" className="inline-flex items-center gap-2 h-14 px-6 rounded-full border border-white/15 text-bone hover:border-gold hover:text-gold transition tracking-wide">
              Ver cortes e serviços <Icon.Arrow />
            </a>
          </div>

          {/* tagline ribbon */}
          <div className="mt-14 flex items-center gap-4 text-[12px] uppercase tracking-[0.28em] text-bone/55">
            <span className="h-px flex-1 bg-white/10 max-w-[80px]" />
            Precisão no corte · Presença no visual
          </div>
        </div>

        {/* right column — arched portrait slot (placeholder for real photo) */}
        <div className="lg:col-span-5">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[200px_200px_24px_24px] border border-gold/30" />
            {/* 🔧 SUBSTITUIR: receber foto real do interior da barbearia / cliente
                 e usar <img src="assets/FOTO_REAL_HERO.jpg" /> no lugar deste slot */}
            <div className="arch photo-frame aspect-[4/5] relative overflow-hidden ring-1 ring-white/10">
              <PhotoSlot id="FOTO_REAL_HERO" label="Ambiente · Cliente" className="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <img src="assets/logo-viana-barber.png" alt="" className="h-14 w-14 rounded-full ring-1 ring-gold/40" />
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

/* ---------------- MARQUEE ---------------- */
function Marquee() {
  const items = [...TAGLINES, ...TAGLINES, ...TAGLINES];
  return (
    <div className="relative border-y border-white/10 bg-smoke/60 overflow-hidden">
      <div className="marquee-track flex gap-12 py-5 whitespace-nowrap will-change-transform">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-2xl sm:text-3xl text-bone/85">
            {t}
            <Icon.Sparkle className="text-gold/80 text-sm" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- SOBRE ---------------- */
function Sobre() {
  return (
    <section id="sobre" className="relative py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 relative">
          <div className="grid grid-cols-2 gap-4">
            {/* 🔧 SUBSTITUIR: foto real interna / cliente */}
            <PhotoSlot id="FOTO_REAL_SOBRE_01" label="Cliente" className="rounded-2xl aspect-[3/4]" />
            <div className="space-y-4 mt-10">
              <PhotoSlot id="FOTO_REAL_SOBRE_02" label="Ambiente" className="rounded-2xl aspect-square" />
              <div className="rounded-2xl bg-gradient-to-br from-dust to-ink border border-white/5 p-5">
                <div className="font-display text-2xl text-gold italic leading-tight">"Mais que corte,<br/>identidade."</div>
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
            A Viana Barber nasceu para entregar mais do que corte: entrega
            cuidado, presença e identidade. Cada atendimento é feito com
            atenção aos detalhes, respeitando o estilo de cada cliente e
            buscando um resultado limpo, moderno e bem finalizado.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-x-6 gap-y-4">
            {[
              "Atendimento com hora marcada",
              "Acabamento navalha em cada visita",
              "Profissionais que vivem o ofício",
              "Ambiente pensado no detalhe",
            ].map((b) => (
              <div key={b} className="flex items-start gap-3">
                <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-gold/15 grid place-items-center text-gold">
                  <Icon.Check className="text-xs" />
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

/* ---------------- ESTILO VIANA BARBER ---------------- */
function Estilo() {
  return (
    <section id="estilo" className="relative py-28 bg-smoke/40 overflow-hidden">
      {/* curved decorative line — inspired by navalha */}
      <svg viewBox="0 0 1400 200" aria-hidden className="absolute -top-10 left-0 w-full opacity-40">
        <path d="M0 100 Q 350 30, 700 100 T 1400 100" fill="none" stroke="#c8a25b" strokeOpacity=".25" strokeWidth="1"/>
      </svg>

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <div className="text-[11px] uppercase tracking-[0.32em] text-gold mb-4">Nossos pilares</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight max-w-2xl">
              O estilo <span className="italic text-gold">Viana Barber.</span>
            </h2>
          </div>
          <p className="text-bone/60 max-w-sm leading-relaxed">
            Quatro princípios que definem a forma como cuidamos de você.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((p) => (
            <div key={p.n} className="relative rounded-3xl bg-ink/60 border border-white/8 p-7 hover:border-gold/40 transition">
              <div className="font-display text-gold/80 text-xs tracking-[0.3em]">{p.n}</div>
              <div className="font-display text-3xl mt-4">{p.title}</div>
              <div className="hairline my-5 max-w-[60px]" />
              <p className="text-bone/60 text-sm leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="font-serif italic text-2xl sm:text-3xl text-bone/85 max-w-3xl mx-auto leading-snug">
            "Detalhes que mudam a aparência. <span className="text-gold">Visual limpo,
            acabamento forte.</span>"
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- SERVIÇOS ---------------- */
function Servicos() {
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
                  {/* 🔧 PREÇO: trocar "Consultar" por valor real em data.jsx */}
                  <div className="text-[10px] uppercase tracking-[0.28em] text-bone/45">A partir de</div>
                  <div className="font-display text-xl text-gold">
                    {s.price === "Consultar" ? "Consultar" : `R$ ${s.price}`}
                  </div>
                </div>
              </div>
              <h3 className="font-display text-2xl mt-6">{s.name}</h3>
              <div className="hairline my-4 max-w-[40px]" />
              <p className="text-bone/65 text-sm leading-relaxed">{s.desc}</p>

              <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer"
                 className="mt-6 inline-flex items-center gap-2 text-sm text-bone/70 group-hover:text-gold transition">
                Agendar <Icon.Arrow className="transition group-hover:translate-x-1" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PLANOS ---------------- */
function Planos() {
  return (
    <section id="planos" className="relative py-28 bg-smoke/40">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-[11px] uppercase tracking-[0.32em] text-gold mb-4">Planos mensais</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
            Estilo todo mês,<br/><span className="italic text-gold">sem complicação.</span>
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
                  {p.name.includes("Premium")  ? <Icon.Crown />   :
                   p.name.includes("Completo") ? <Icon.Sparkle /> :
                                                 <Icon.Scissor />}
                </div>
                <div className="font-display text-xl">{p.name}</div>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-bone/60 text-sm mb-1">R$</span>
                {/* 🔧 PREÇO REAL: trocar VALOR_AQUI em data.jsx */}
                <span className="font-display text-5xl">{p.price}</span>
                <span className="text-bone/55 text-sm">{p.cadence}</span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-bone/40 mt-1">Consultar disponibilidade</div>

              <div className="hairline my-6" />

              <ul className="space-y-3">
                {p.items.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-sm text-bone/80">
                    <span className={`mt-0.5 h-5 w-5 shrink-0 rounded-full grid place-items-center ${p.highlight ? "bg-gold/20 text-gold" : "bg-white/5 text-gold"}`}>
                      <Icon.Check className="text-xs" />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>

              <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer"
                 className={`mt-7 inline-flex w-full items-center justify-center gap-2 h-12 rounded-full font-semibold text-sm tracking-wide transition
                   ${p.highlight ? "bg-gold text-ink hover:bg-goldLite" : "border border-white/15 text-bone hover:border-gold hover:text-gold"}`}>
                Quero esse plano <Icon.Arrow />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- GALERIA ---------------- */
function Galeria() {
  // bento layout
  const layouts = [
    "row-span-2",
    "",
    "row-span-2 col-span-1",
    "",
    "col-span-2",
    "row-span-2",
    "",
    "",
  ];
  return (
    <section id="galeria" className="relative py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <div className="text-[11px] uppercase tracking-[0.32em] text-gold mb-4">Portfólio</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
              Cortes que <span className="italic text-gold">falam por si.</span>
            </h2>
          </div>
          <a href={BRAND.instagram} target="_blank" rel="noreferrer"
             className="inline-flex items-center gap-2 text-bone/70 hover:text-gold transition self-start lg:self-end">
            <Icon.Instagram /> Veja mais em {BRAND.instagramHandle} <Icon.Arrow />
          </a>
        </div>

        {/* 🔧 SUBSTITUIR: cada PhotoSlot deve receber uma foto real do
             Instagram da barbearia. Quando tiver os arquivos, troque
             pelo componente <img src="assets/<id>.jpg" /> ou edite GALLERY
             em data.jsx adicionando `src: "assets/<id>.jpg"` */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px] sm:auto-rows-[240px]">
          {GALLERY.map((g, i) => (
            <div key={g.id} className={`relative rounded-2xl overflow-hidden ring-1 ring-white/5 ${layouts[i] || ""}`}>
              {g.src ? (
                <img src={g.src} alt={g.label} className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                <PhotoSlot id={g.id} label={g.label} className="absolute inset-0" />
              )}
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-bone/45 italic">
          Slots prontos para receber as fotos reais do Instagram da barbearia.
        </p>
      </div>
    </section>
  );
}

/* ---------------- CTA STRIP ---------------- */
function CTAStrip() {
  return (
    <section className="relative py-20 bg-gradient-to-b from-ink to-smoke/60 border-y border-white/8">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 text-center">
        <p className="font-display text-3xl sm:text-5xl leading-tight max-w-3xl mx-auto">
          "Seu estilo <span className="italic text-gold">merece atenção.</span>"
        </p>
        <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer"
           className="btn-gold mt-10 inline-flex items-center gap-3 h-14 px-7 rounded-full bg-gold text-ink font-semibold tracking-wide hover:bg-goldLite transition">
          <Icon.Whatsapp className="text-xl" /> Agendar meu horário
        </a>
      </div>
    </section>
  );
}

/* ---------------- CONTATO ---------------- */
function Contato() {
  return (
    <section id="contato" className="relative py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12">
        <div>
          <div className="text-[11px] uppercase tracking-[0.32em] text-gold mb-4">Visite a barbearia</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
            Cadeira aberta,<br/><span className="italic text-gold">papo bom.</span>
          </h2>
          <p className="mt-6 text-bone/60 leading-relaxed max-w-md">
            Agende seu horário pelo WhatsApp ou siga a barbearia no Instagram
            para acompanhar os cortes da semana.
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full border border-gold/40 grid place-items-center text-gold"><Icon.Pin /></div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.28em] text-bone/50">Endereço</div>
                {/* 🔧 SUBSTITUIR em data.jsx: BRAND.address */}
                <div className="text-bone mt-1 font-mono text-sm">{BRAND.address}</div>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full border border-gold/40 grid place-items-center text-gold"><Icon.Clock /></div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.28em] text-bone/50">Horário</div>
                {/* 🔧 SUBSTITUIR em data.jsx: BRAND.hours */}
                <div className="text-bone mt-1 font-mono text-sm">{BRAND.hours}</div>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full border border-gold/40 grid place-items-center text-gold"><Icon.Whatsapp /></div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.28em] text-bone/50">WhatsApp</div>
                {/* 🔧 SUBSTITUIR em data.jsx: BRAND.whatsapp e BRAND.phone */}
                <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer" className="text-bone hover:text-gold transition mt-1 block font-mono text-sm">{BRAND.phone}</a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full border border-gold/40 grid place-items-center text-gold"><Icon.Instagram /></div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.28em] text-bone/50">Instagram</div>
                <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="text-bone hover:text-gold transition mt-1 block">{BRAND.instagramHandle}</a>
              </div>
            </li>
          </ul>

          <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer"
             className="btn-gold mt-10 inline-flex items-center gap-3 h-14 px-7 rounded-full bg-gold text-ink font-semibold tracking-wide hover:bg-goldLite transition">
            <Icon.Whatsapp className="text-xl" /> Falar pelo WhatsApp
          </a>
        </div>

        {/* Contact card with monogram + curved lines (no fake map) */}
        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[5/6] bg-gradient-to-br from-[#0e0c0a] to-[#1a1410]">
            <svg viewBox="0 0 400 480" aria-hidden className="absolute inset-0 w-full h-full">
              <g fill="none" stroke="#c8a25b" strokeOpacity=".22">
                <path d="M-20 120 Q 200 20, 420 140" />
                <path d="M-20 200 Q 200 100, 420 220" />
                <path d="M-20 360 Q 200 260, 420 380" strokeOpacity=".15"/>
                <path d="M-20 440 Q 200 340, 420 460" strokeOpacity=".10"/>
              </g>
              {/* monogram */}
              <g transform="translate(200 240)">
                <circle r="84" fill="none" stroke="#c8a25b" strokeOpacity=".35"/>
                <circle r="62" fill="#c8a25b" fillOpacity=".07"/>
                <text x="0" y="22" textAnchor="middle"
                      fontFamily="Playfair Display, serif" fontStyle="italic"
                      fontSize="70" fill="#c8a25b">V</text>
              </g>
            </svg>
            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 bg-ink/85 backdrop-blur border border-white/10 rounded-2xl p-4">
              <img src="assets/logo-viana-barber.png" alt="" className="h-12 w-12 rounded-full" />
              <div className="leading-tight flex-1 min-w-0">
                <div className="font-display text-lg">Viana Barber</div>
                <div className="text-[11px] text-bone/55 truncate">{BRAND.instagramHandle}</div>
              </div>
              <a href={BRAND.instagram} target="_blank" rel="noreferrer"
                 className="h-10 w-10 rounded-full border border-white/15 grid place-items-center text-bone hover:text-gold hover:border-gold transition">
                <Icon.Arrow />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="relative pt-20 pb-10 border-t border-white/8 bg-smoke/30">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-3 gap-10 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img src="assets/logo-viana-barber.png" alt="" className="h-12 w-12 rounded-full" />
              <div>
                <div className="font-display text-xl">Viana <span className="text-gold">Barber</span></div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-bone/45">Barbearia</div>
              </div>
            </div>
            <p className="text-bone/55 text-sm leading-relaxed max-w-xs italic font-serif">
              "Mais que corte, identidade."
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
              <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="h-11 w-11 rounded-full border border-white/15 grid place-items-center hover:border-gold hover:text-gold transition"><Icon.Instagram /></a>
              <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer" className="h-11 w-11 rounded-full border border-white/15 grid place-items-center hover:border-gold hover:text-gold transition"><Icon.Whatsapp /></a>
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

function StickyWhats() {
  return (
    <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer"
       className="fixed bottom-6 right-6 z-30 h-14 w-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-2xl pulse-ring hover:scale-105 transition">
      <Icon.Whatsapp className="text-2xl" />
      <span className="sr-only">Falar pelo WhatsApp</span>
    </a>
  );
}

Object.assign(window, {
  Nav, MobileMenu, Hero, Marquee, Sobre, Estilo, Servicos, Planos,
  Galeria, CTAStrip, Contato, Footer, StickyWhats,
});
