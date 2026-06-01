import { Bot, Menu, User } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-[#1A237E] px-8 py-4">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between">
        <div className="flex items-center gap-3">
          <Bot className="h-8 w-8 text-[#00BCD4]" />
          <h1 className="font-bold text-white" style={{ fontSize: '24px' }}>CentralAI</h1>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-white/90 hover:text-[#00BCD4] transition-colors">
            Início
          </a>
          <a href="#compare" className="text-white/90 hover:text-[#00BCD4] transition-colors">
            Comparar IAs
          </a>
          <a href="#about" className="text-white/90 hover:text-[#00BCD4] transition-colors">
            Sobre
          </a>
        </div>

        <div className="flex items-center gap-4">
          <button
            className="flex items-center gap-2 rounded-lg bg-[#00BCD4] px-4 py-2 text-white hover:bg-[#00ACC1] transition-colors"
            aria-label="Acessar conta"
          >
            <User className="h-5 w-5" />
            <span className="hidden sm:inline">Entrar</span>
          </button>
          <button className="md:hidden text-white" aria-label="Menu">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}
