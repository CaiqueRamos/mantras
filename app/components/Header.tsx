import { motion } from "framer-motion";

const text = "BUFF DO TIO";
const letters = text.split("");

export function Header() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-transparent sticky top-0 z-50 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <a 
          href="#" 
          className="flex items-center space-x-1 text-2xl sm:text-3xl font-extrabold tracking-wider"
        >
          {letters.map((letter, index) => (
            <motion.span
              key={index}
              className="inline-block text-green-400 transition-all duration-300 hover:text-green-300 hover:drop-shadow-[0_0_16px_rgba(52,211,153,1)] cursor-pointer"
              initial={{ opacity: 0, y: -20 }}
              animate={{ 
                opacity: 1, 
                y: 0
              }}
              transition={{ 
                delay: index * 0.08,
                duration: 0.4,
                type: "spring",
                stiffness: 200
              }}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </a>
        <nav className="hidden sm:flex space-x-4">
          <a
            href="#servicos"
            className="text-gray-300 hover:text-green-400 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
          >
            Serviços
          </a>
          <a
            href="#vantagens"
            className="text-gray-300 hover:text-green-400 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
          >
            Vantagens
          </a>
          <a
            href="#contato"
            className="text-gray-300 hover:text-green-400 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
          >
            Contato
          </a>
        </nav>
        <a
          href="#contato"
          className="sm:hidden text-green-400 font-bold hover:text-green-300 transition"
        >
          Contato
        </a>
      </div>
    </motion.header>
  );
}
