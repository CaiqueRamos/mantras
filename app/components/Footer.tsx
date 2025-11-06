import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start text-center md:text-left space-y-4 md:space-y-0">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-xl font-extrabold text-green-400 tracking-wider mb-2">BUFF DO TIO</span>
            <p className="text-sm text-gray-500">© 2025 BUFF DO TIO. Todos os direitos reservados.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium">
            <a href="#" className="text-gray-400 hover:text-green-400 transition">
              QUEM SOMOS
            </a>
            <a href="#contato" className="text-gray-400 hover:text-green-400 transition">
              CONTATO
            </a>
            <a href="#" className="text-gray-400 hover:text-green-400 transition">
              TERMOS E SERVIÇOS
            </a>
            <a href="#" className="text-gray-400 hover:text-green-400 transition">
              POLÍTICA DE PRIVACIDADE
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

