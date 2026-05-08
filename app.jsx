/* App entry — composes the Viana Barber landing page */
const { useState } = React;

function App() {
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
        <Galeria />
        <CTAStrip />
        <Contato />
      </main>
      <Footer />
      <StickyWhats />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("app")).render(<App />);
