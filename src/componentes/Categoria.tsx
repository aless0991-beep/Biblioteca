import React from 'react'

import "./Categoria.css";

type CategoriaProps = {
  icon: string;
  nombre: string;
  cantidad: number;
};

function Categoria({ icon, nombre, cantidad }: CategoriaProps) {
  return (
    <div className="categoria-item">
      <span className="categoria-icon">{icon}</span>
      <span className="categoria-nombre">{nombre}</span>
      <span className="categoria-cantidad">{cantidad}</span>
    </div>
  );
}

export default Categoria;
