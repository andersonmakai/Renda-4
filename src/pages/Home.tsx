import React from "react";
import CardImovel from "../components/CardImovel";

function Home() {
  const imoveis = [
    { titulo: "Apartamento", preco: "150.000 Kz/mês", imagem: "apto.jpg" },
    { titulo: "Casa", preco: "200.000 Kz/mês", imagem: "casa.jpg" },
    { titulo: "Quarto", preco: "100.000 Kz/mês", imagem: "quarto.jpg" },
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold mb-2">Encontre seu próximo aluguel</h2>
      <p className="text-gray-600 mb-6">Descubra espaços para alugar</p>

      <div className="grid grid-cols-3 gap-6">
        {imoveis.map((i) => (
          <CardImovel key={i.titulo} {...i} />
        ))}
      </div>
    </div>
  );
}

export default Home;