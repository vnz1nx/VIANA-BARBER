"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { BRAND } from "@/lib/data";
import { Whatsapp, Menu } from "./icons";

const links: [string, string][] = [
  ["Sobre",     "#sobre"],
  ["Estilo",    "#estilo"],
  ["Serviços",  "#servicos"],
  ["Planos",    "#planos"],
  ["Galeria",   "#galeria"],
  ["Contato",   "#contato"],
];

export default function Nav({ setOpen }: { setOpen: (b: boolean) => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled ? "backdrop-blur-md bg-ink/85 border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <Image
            src="/assets/logo-viana-barber.png"
            alt="Viana Barber"
            width={48}
            height={48}
            unoptimized
            className="h-12 w-12 object-contain"
          />
          <div className="leading-tight hidden sm:block">
            <div className="font-display text-bone text-lg tracking-wide">
              Viana <span className="text-gold">Barber</span>
            </div>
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
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-gold hidden md:inline-flex items-center gap-2 px-5 h-11 rounded-full bg-gold text-ink font-semibold text-sm tracking-wide hover:bg-goldLite transition"
          >
            <Whatsapp /> Agendar
          </a>
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden h-11 w-11 rounded-full border border-white/15 text-bone grid place-items-center"
            aria-label="Abrir menu"
          >
            <Menu />
          </button>
        </div>
      </div>
    </header>
  );
}
