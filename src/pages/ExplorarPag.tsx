


import { useState } from "react";
import Navbar from "../componentes/Navbar";
import Explorar from "../componentes/Explorar";
import EncabezadoExplorar from "../componentes/EncabezadoExplorar";
import BuscadorExplorar from "../componentes/BuscadorExplorar";
import LibrosExplorar from "../componentes/LibrosExplorar";
import "./ExplorarPag.css";
import TemasPopulares from "../componentes/TemasPopulares";

function ExplorarPag() {
  const [busqueda, setBusqueda] = useState("");
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todos");

  return (
    <>
      <Navbar />

      <main className="explore-page">
        <Explorar />

        <section className="explore-content">
          <EncabezadoExplorar />

          <BuscadorExplorar
            busqueda={busqueda}
            onBusquedaChange={setBusqueda}
          />
          <TemasPopulares
            categoriaSeleccionada={categoriaSeleccionada}
            onCategoriaChange={setCategoriaSeleccionada}
          />

          <LibrosExplorar
            busqueda={busqueda}
            categoriaSeleccionada={categoriaSeleccionada}
          />
        </section>
      </main>
    </>
  );
}

export default ExplorarPag;
