export function Footer() {
  const links = ["Sobre", "Suporte", "Termos", "Privacidade"];

  return (
    <footer className="bg-white border-t border-slate-200 mt-16">
      <div className="max-w-[1600px] mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-sm">
            Plataforma de Ensino – Igreja Comunidade © 2025
          </p>
          <nav className="flex items-center gap-6">
            {links.map((link, index) => (
              <a
                key={index}
                href="#"
                className="text-slate-600 text-sm hover:text-blue-600 transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
