import React from 'react'


import "./Disponibilidad.css";

type DisponibilidadProps = {
  nombre: string;
  cantidad: number;
};

function Disponibilidad({ nombre, cantidad }: DisponibilidadProps) {
  return (
    <label className="disponibilidad-item">
      <input type="checkbox" />
      <span className="disponibilidad-nombre">{nombre}</span>
      <span className="disponibilidad-cantidad">{cantidad}</span>
    </label>
  );
}

export default Disponibilidad;