import { motion } from "framer-motion";
import heroImage from "../img/heroi-com-fundo.jpg";

export function Hero() {
  return (
    <section className="relative min-h-[600px] sm:min-h-[700px] lg:min-h-[800px] overflow-hidden">
      {/* Imagem de fundo cobrindo tudo */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Tio do Buff - 100% Confiável"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Degradê preto da esquerda para direita */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30"></div>
      
      {/* Conteúdo */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full min-h-[600px] sm:min-h-[700px] lg:min-h-[800px] flex items-center">
        <div className="w-full lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white mb-6 leading-tight">
              <span className="text-yellow-400">LUZENTE</span> COM O BUFF DO TIO!
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-lg lg:max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Sua loja #1 para serviços e itens em jogos. 100% CONFIÁVEL, Preço Justo e Entrega Rápida.
            </p>
            <motion.a
              href="#contato"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.1, delay: 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-4 text-lg font-bold rounded-xl bg-green-500 text-gray-900 uppercase tracking-widest shadow-2xl hover:bg-green-400 focus:outline-none focus:ring-4 focus:ring-green-500 focus:ring-opacity-50 transition-all duration-200"
            >
              PEÇA SEU BUFF AGORA!
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
