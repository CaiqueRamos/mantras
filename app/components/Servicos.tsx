import { motion } from "framer-motion";

const servicos = [
  {
    title: "Dungeons & Tokens",
    titleColor: "text-yellow-400",
    items: [
      { name: "T1/T2", price: "R$ 3,00", icon: "⚔️" },
      { name: "T3/T4 Trial N1", price: "R$ 7,00", icon: "⚔️" },
      { name: "Solo (Hard)", price: "R$ 20,00", icon: "⚔️" },
      { name: "Token Abys (1K)", price: "R$ 0,75", icon: "🪙" },
      { name: "Nebula (1 hora)", price: "R$ 18,90", icon: "⏳" },
      { name: "Contrato Resis/Aberta", price: "R$ 0,50", icon: "📜" },
    ],
  },
  {
    title: "Raids & Trials",
    titleColor: "text-yellow-400",
    items: [
      { name: "Normal (todos bosses)", price: "R$ 35,00", icon: "🔥" },
      { name: "Hard (1º ou 2º boss)", price: "R$ 35,00", icon: "🔥" },
      { name: "Hard (Boss 3)", price: "R$ 45,00", icon: "🔥" },
      { name: "Pacote Hard Full", price: "R$ 100,00", icon: "⭐", highlight: true },
      { name: "Pacote Full Normal/Hard (4 sem.)", price: "A Combinar", icon: "📦", highlight: true },
      { name: "NOVO: T1 Trial (por DG)", price: "R$ 7,00", icon: "🚨", new: true },
      { name: "NOVO: T6 Trial", price: "R$ 69,90", icon: "🚨", new: true },
    ],
  },
  {
    title: "Outros Serviços & Soluções",
    titleColor: "text-green-400",
    items: [
      { name: "NOVO: Leveling 1 ao 55 (6k GS)", price: "R$ 125,00", icon: "⬆️", new: true },
      { name: "NOVO: Path Of Ascension (Todas Steps)", price: "R$ 100,00", icon: "⛰️", new: true },
      { name: "Montamos sua Build (Quest Logg)", price: "R$ 59,90", icon: "⚙️" },
      { name: "* Profissionais da Classe", price: "", icon: "", note: true },
    ],
  },
];

export function Servicos() {
  return (
    <section id="servicos" className="py-16 sm:py-24 bg-[#1e1e1e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-extrabold text-white text-center mb-12 uppercase"
        >
          NOSSOS SERVIÇOS
        </motion.h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {servicos.map((servico, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="price-card rounded-xl p-8 shadow-2xl flex flex-col"
            >
              <h3 className={`text-2xl font-extrabold ${servico.titleColor} mb-6 border-b border-gray-700 pb-3 text-center`}>
                {servico.title}
              </h3>
              <ul className="space-y-4 text-gray-300 flex-grow">
                {servico.items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className={`flex justify-between items-center ${
                      item.note ? "text-sm text-gray-500 italic pt-2" : ""
                    }`}
                  >
                    {!item.note && (
                      <>
                        <span className="flex items-center">
                          <span className={`mr-2 ${item.new ? "text-red-400" : item.highlight ? "text-yellow-400" : "text-green-400"}`}>
                            {item.icon}
                          </span>
                          <span className={item.highlight ? "font-bold text-green-400" : ""}>{item.name}</span>
                        </span>
                        <span className={`font-bold ${item.highlight ? "text-yellow-300 text-lg" : "text-white"}`}>
                          {item.price}
                        </span>
                      </>
                    )}
                    {item.note && <span>{item.name}</span>}
                  </li>
                ))}
              </ul>
              <div className="mt-8 text-center">
                <a
                  href="#contato"
                  className="inline-block px-6 py-2 text-sm font-bold rounded-lg bg-gray-700 text-green-400 hover:bg-gray-600 transition duration-200"
                >
                  VER DETALHES
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

