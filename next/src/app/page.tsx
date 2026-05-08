"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import MobileMenu from "@/components/MobileMenu";
import Hero from "@/components/Hero";
import Sobre from "@/components/Sobre";
import Servicos from "@/components/Servicos";
import Planos from "@/components/Planos";
import CTAStrip from "@/components/CTAStrip";
import Contato from "@/components/Contato";
import Footer from "@/components/Footer";
import StickyWhats from "@/components/StickyWhats";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ink text-bone">
      <Nav setOpen={setMenuOpen} />
      <MobileMenu open={menuOpen} setOpen={setMenuOpen} />
      <main>
        <Hero />
        <Sobre />
        <Servicos />
        <Planos />
        <CTAStrip />
        <Contato />
      </main>
      <Footer />
      <StickyWhats />
    </div>
  );
}
