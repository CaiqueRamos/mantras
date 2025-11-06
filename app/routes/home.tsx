import type { Route } from "./+types/home";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { Vantagens } from "../components/Vantagens";
import { Servicos } from "../components/Servicos";
import { Contato } from "../components/Contato";
import { Footer } from "../components/Footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Peça seu BUFF – Serviços e Itens" },
    { name: "description", content: "Sua loja #1 para serviços e itens em jogos. 100% CONFIÁVEL, Preço Justo e Entrega Rápida." },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Vantagens />
        <Servicos />
        <Contato />
      </main>
      <Footer />
    </div>
  );
}
