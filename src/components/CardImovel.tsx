import React from "react";

interface Props {
  titulo: string;
  preco: string;
  imagem: string;
}

function CardImovel({ titulo, preco, imagem }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <img src={imagem} alt={titulo} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-semibold">{titulo}</h3>
        <p className="text-gray-700">{preco}</p>
      </div>
    </div>
  );
}

export default CardImovel;