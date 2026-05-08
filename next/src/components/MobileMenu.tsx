"use client";

import Image from "next/image";
import { BRAND } from "@/lib/data";
import { Whatsapp, Close } from "./icons";

const links: [string, string][] = [
  ["Sobre",     "#sobre"],
  ["Estilo",    "#estilo"],
  ["Serviços",  "#servicos"],
  ["Planos",    "#planos"],
  ["Galeria",   "#galeria"],
  ["Contato",   "#contato"],
];

export default function MobileMenu({ open, setOpen }: { open: boolean; setOpen: (b: boolean) => void }) {
  return (
    <div className={`fixed inset-0 z-50 lg:hidden transition ${open ? "" : "pointer-events-none"}`}>
      <div
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-ink/80 backdrop-blur-md transition-opacity duration-500 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        className={`absolute right-0 top-0 h-full w-[86%] max-w-sm bg-smoke border-l border-white/10 p-7 flex flex-col transition-transform duration-500 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <Image src="/assets/logo-viana-barber.png" alt="" width={40} height={40} unoptimized className="h-10 w-10 object-contain" />
            <span className="font-display text-lg">Viana <span className="text-gold">Barber</span></span>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="h-10 w-10 rounded-full border border-white/15 grid place-items-center"
            aria-label="Fechar menu"
          >
            <Close />
          </button>
        </div>
        <nav className="flex flex-col gap-1">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="font-display text-3xl py-3 border-b border-white/5 hover:text-gold transition"
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href={BRAND.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-auto btn-gold inline-flex items-center justify-center gap-2 h-14 rounded-full bg-gold text-ink font-semibold tracking-wide"
        >
          <Whatsapp /> Agendar meu horário
        </a>
      </aside>
    </div>
  );
}
