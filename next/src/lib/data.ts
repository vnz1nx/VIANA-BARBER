/* ============================================================
   VIANA BARBER — DADOS DO SITE
   ⚠️ TROQUE OS PLACEHOLDERS POR INFORMAÇÕES REAIS DA BARBEARIA
   ============================================================ */

export type ServiceIcon = "scissor" | "fade" | "beard" | "combo" | "spark" | "razor";

export interface Service {
  name: string;
  price: string;
  desc: string;
  icon: ServiceIcon;
}

export interface Plan {
  name: string;
  price: string;
  cadence: string;
  items: string[];
  highlight: boolean;
  tag?: string;
}

export interface GalleryItem {
  id: string;
  src: string | null;
  label: string;
}

export interface Pillar {
  n: string;
  title: string;
  text: string;
}

/* ---------------- BRAND ---------------- */
const _brand = {
  name: "Viana Barber",
  tagline: "Barbearia",

  // 🔧 SUBSTITUIR — formato internacional, só números (ex.: "5562999999999")
  whatsapp: "62994937141",
  whatsappMsg: "Bom dia!!!!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20horário",

  // 🔧 SUBSTITUIR — telefone para exibição
  phone: "62994937141",

  // Instagram oficial — confirmado
  instagram: "https://www.instagram.com/viana.barber__/",
  instagramHandle: "@viana.barber__",

  // 🔧 SUBSTITUIR
  address: "QD 21,LT 13, CASA 1,AVENIDA GYN 20",

  // 🔧 SUBSTITUIR
  hours: "9Hrs as 20Hrs",
};

export const BRAND = {
  ..._brand,
  whatsappUrl: `https://wa.me/${_brand.whatsapp}?text=${_brand.whatsappMsg}`,
};

/* ---------------- SERVIÇOS ---------------- */
export const SERVICES: Service[] = [
  { name: "Corte", price: "25,00", icon: "scissor", desc: "" },
  { name: "Barba na Maquina", price: "15,00", icon: "beard",    desc: "" },
  { name: "Barba na Navalha", price: "20,00", icon: "beard",   desc: "" },
  { name: "Sobrancelha", price: "5,00", icon: "scissor",   desc: "" },
  { name: "Luzes", price: "80,00", icon: "spark",   desc: "" },
  { name: "Nevou", price: "120,00", icon: "spark", desc: "" },
  { name: "Pigmentação", price: "20,00", icon: "fade",    desc: "" },
  { name: "Hidratação", price: "25,00", icon: "fade",   desc: "" },
];

/* ---------------- PLANOS ---------------- */
export const PLANS: Plan[] = [
  {
    name: "Plano Barba",
    price: "59,90",
    cadence: "/mês",
    items: ["4 Barbas por mês", "Atendimento com hora marcada", "Consultar disponibilidade"],
    highlight: false,
  },
  {
    name: "Plano Cortes",
    price: "79,90",
    cadence: "/mês",
    items: ["4 Cortes por mês", "Atendimento com hora marcada", "Consultar disponibilidade"],
    highlight: false,
    tag: "Mais procurado",
  },
  {
    name: "Plano Luxo",
    price: "99,90",
    cadence: "/mês",
    items: ["4 Barbas + 2 Cortes por mês", "Atendimento com hora marcada", "Consultar disponibilidade"],
    highlight: true,
  },
  {
    name: "Plano Prime",
    price: "150",
    cadence: "/mês",
    items: ["4 Barbas + 4 Cortes por mês", "Atendimento com hora marcada", "Consultar disponibilidade"],
    highlight: true,
  },
];

export const PILLARS: Pillar[] = [
  { n: "01", title: "Cuidado",     text: "Atendimento com atenção real ao detalhe, do shampoo ao acabamento." },
  { n: "02", title: "Presença",    text: "Ambiente pensado para você desligar do dia e sair renovado." },
  { n: "03", title: "Identidade",  text: "Cada corte respeita seu rosto, seu cabelo e o seu estilo." },
  { n: "04", title: "Acabamento",  text: "Linhas limpas, transições marcadas e finalização impecável." },
];
