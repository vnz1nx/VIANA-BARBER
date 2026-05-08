/* ============================================================
   VIANA BARBER — DADOS DO SITE
   ------------------------------------------------------------
   ⚠️  TROQUE OS PLACEHOLDERS POR INFORMAÇÕES REAIS DA BARBEARIA
   ⚠️  Não usar dados inventados.
   ============================================================ */

const BRAND = {
  name: "Viana Barber",
  tagline: "Barbearia",

  // 🔧 SUBSTITUIR PELO WHATSAPP REAL — formato internacional, só números
  whatsapp: "62994937141",
  whatsappMsg: "Olá,%20vim%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20horário",

  // 🔧 SUBSTITUIR PELO TELEFONE REAL para exibição
  phone: "62994937141",

  // Instagram oficial — confirmado
  instagram: "https://www.instagram.com/viana.barber__/",
  instagramHandle: "@viana.barber__",

  // 🔧 SUBSTITUIR PELO ENDEREÇO REAL
  address: "QD 24,LT 13,CASA 1, AVENIDA GYN 20",

  // 🔧 SUBSTITUIR PELO HORÁRIO REAL DE FUNCIONAMENTO
  hours: "09 AS 20Hrs",
};
// Não edite a linha abaixo — é montada a partir dos campos acima.
BRAND.whatsappUrl = `https://wa.me/${BRAND.whatsapp}?text=${BRAND.whatsappMsg}`;

/* ============================================================
   SERVIÇOS
   ------------------------------------------------------------
   Preços não foram fornecidos — manter "Consultar" até receber
   tabela oficial. Para usar valor real, troque em `price`.
   ============================================================ */
const SERVICES = [
  {
    name: "Corte masculino",
    price: "Consultar",
    icon: "scissor",
  },
  {
    name: "Degradê",
    price: "Consultar",
    icon: "fade",
  },
  {
    name: "Barba",
    price: "Consultar",
    icon: "beard",
  },
  {
    name: "Corte + Barba",
    price: "Consultar",
    icon: "combo",
  },
  {
    name: "Sobrancelha",
    price: "Consultar",
    icon: "spark",
  },
  {
    name: "Acabamento / Pezinho",
    price: "Consultar",
    icon: "razor",
  },
];

/* ============================================================
   PLANOS — sem preços inventados.
   Substitua "VALOR_AQUI" pelos valores oficiais quando definidos.
   ============================================================ */
const PLANS = [
  {
    name: "Plano BARBA",
    price: "R$59,90",
    cadence: "/mês",
    items: [
      "Cortes mensais",
      "Atendimento com hora marcada",
      "Consultar disponibilidade",
    ],
    highlight: false,
  },
  {
    name: "Plano Completo",
    price: "VALOR_AQUI",
    cadence: "/mês",
    items: [
      "Corte + barba no mês",
      "Acabamento incluso",
      "Consultar disponibilidade",
    ],
    highlight: true,
    tag: "Mais procurado",
  },
  {
    name: "Plano Premium",
    price: "VALOR_AQUI",
    cadence: "/mês",
    items: [
      "Cortes e barbas sem limite",
      "Tratamentos inclusos",
      "Consultar disponibilidade",
    ],
    highlight: false,
  },
];

/* ============================================================
   GALERIA
   ------------------------------------------------------------
   ⚠️  Slots vazios prontos para receber fotos reais do Instagram
       https://www.instagram.com/viana.barber__/
   - `src: null` → renderiza placeholder elegante
   - Quando tiver a foto, troque para: src: "assets/fotoCliente01.jpg"
   ============================================================ */
const GALLERY = [
  { id: "fotoCliente01", src: null, label: "Cliente / Corte" },
  { id: "fotoCorte01",   src: null, label: "Corte / Degradê"  },
  { id: "fotoCliente02", src: null, label: "Cliente / Barba"  },
  { id: "fotoCorte02",   src: null, label: "Corte + Barba"    },
  { id: "fotoCliente03", src: null, label: "Acabamento"       },
  { id: "fotoCorte03",   src: null, label: "Cliente"          },
  { id: "fotoCliente04", src: null, label: "Detalhe"          },
  { id: "fotoCorte04",   src: null, label: "Cliente"          },
];

/* ============================================================
   FRASES DE IMPACTO — usadas no marquee e em divisores
   ============================================================ */
const TAGLINES = [
  "Precisão no corte",
  "Presença no visual",
  "Detalhes que mudam a aparência",
  "Mais que corte, identidade",
  "Visual limpo, acabamento forte",
  "Seu estilo merece atenção",
];

/* ============================================================
   PILARES — "O estilo Viana Barber"
   ============================================================ */
const PILLARS = [
  {
    n: "01",
    title: "Cuidado",
    text: "Atendimento com atenção real ao detalhe, do shampoo ao acabamento.",
  },
  {
    n: "02",
    title: "Presença",
    text: "Ambiente pensado para você desligar do dia e sair renovado.",
  },
  {
    n: "03",
    title: "Identidade",
    text: "Cada corte respeita seu rosto, seu cabelo e o seu estilo.",
  },
  {
    n: "04",
    title: "Acabamento",
    text: "Linhas limpas, transições marcadas e finalização impecável.",
  },
];

window.BRAND = BRAND;
window.SERVICES = SERVICES;
window.PLANS = PLANS;
window.GALLERY = GALLERY;
window.TAGLINES = TAGLINES;
window.PILLARS = PILLARS;
