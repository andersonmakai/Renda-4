import React from "react";
import { Home, Search, Heart, PlusCircle, User } from "lucide-react";

function Sidebar() {
  const links = [
    { name: "Início", icon: <Home size={20} />, href: "#" },
    { name: "Buscar", icon: <Search size={20} />, href: "#" },
    { name: "Favoritos", icon: <Heart size={20} />, href: "#" },
    { name: "Anunciar", icon: <PlusCircle size={20} />, href: "#" },
    { name: "Conta", icon: <User size={20} />, href: "#" },
  ];

  return (
    <div className="w-64 bg-black text-gold-400 flex flex-col p-4">
      <h1 className="text-2xl font-bold mb-8 text-gold-400">Imóveis</h1>
      <nav className="flex flex-col gap-4">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="flex items-center gap-2 hover:text-white"
          >
            {link.icon}
            {link.name}
          </a>
        ))}
      </nav>
    </div>
  );
}

export default Sidebar;