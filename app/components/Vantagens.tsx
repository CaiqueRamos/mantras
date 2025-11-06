import { motion } from "framer-motion";

const vantagens = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 18.98c-4.14-1.25-7-5.18-7-9.98V6.3l7-3.23 7 3.23v3.7c0 4.8-2.86 8.73-7 9.98z" />
        <path d="M12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
        <path fill="#34d399" d="M13 15h-2v-4h2v4zm0-6h-2V7h2v2z" />
      </svg>
    ),
    title: "100% CONFIÁVEL",
    description: "Sua segurança é a prioridade.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.5 14.5l-1.5-1.5-3.5 3.5-1.5-1.5-1.5 1.5 3 3 5-5zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
        <path d="M12.5 11H11v6h1.5v-6zm0-3.5H11v1.5h1.5V7.5z" />
      </svg>
    ),
    title: "COMPRA E VENDA SEGURA",
    description: "Transações monitoradas.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
      </svg>
    ),
    title: "PREÇO JUSTO | ENTREGA",
    description: "Melhor custo-benefício garantido.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z" />
      </svg>
    ),
    title: "RAPIDEZ NA ENTREGA",
    description: "BUFF imediato para sua conta.",
  },
];

export function Vantagens() {
  return (
    <section id="vantagens" className="py-16 bg-[#121212] border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl sm:text-3xl font-extrabold text-white mb-10 uppercase tracking-wider"
        >
          POR QUE ESCOLHER O BUFF DO TIO?
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {vantagens.map((vantagem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="p-4 rounded-lg flex flex-col items-center"
            >
              <div className="text-green-400 mb-3">{vantagem.icon}</div>
              <p className="text-lg font-bold text-white">{vantagem.title}</p>
              <p className="text-sm text-gray-400 mt-1">{vantagem.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

