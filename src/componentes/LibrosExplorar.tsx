
import { useState } from "react";
import { books } from "../data/books";
import BookCard from "./BookCard";
import "./LibrosExplorar.css";

type LibrosExplorarProps = {
  busqueda: string;
  categoriaSeleccionada: string;
};

function LibrosExplorar({
  busqueda,
  categoriaSeleccionada,
}: LibrosExplorarProps) {
  const [orden, setOrden] = useState("relevantes");

  const librosFiltrados = books.filter((book) => {
    const texto = busqueda.toLowerCase();

    const coincideBusqueda =
      book.title.toLowerCase().includes(texto) ||
      book.author.toLowerCase().includes(texto) ||
      book.categories.some((category) =>
        category.toLowerCase().includes(texto)
      );

    const coincideCategoria =
      categoriaSeleccionada === "Todos" ||
      book.categories.some(
        (category) =>
          category.toLowerCase() === categoriaSeleccionada.toLowerCase()
      );

    return coincideBusqueda && coincideCategoria;
  });

  const librosOrdenados = [...librosFiltrados].sort((a, b) => {
    if (orden === "calificacion") {
      return b.rating - a.rating;
    }

    if (orden === "titulo") {
      return a.title.localeCompare(b.title);
    }

    return 0;
  });

  return (
    <section className="libros-explorar">
      <div className="libros-explorar-encabezado">
        <span>{librosOrdenados.length} libros encontrados</span>

        <div className="ordenar-libros">
          <label htmlFor="orden-libros">Ordenar por</label>

          <select
            id="orden-libros"
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
          >
            <option value="relevantes">Más relevantes</option>
            <option value="calificacion">Mejor calificados</option>
            <option value="titulo">Nombre: A-Z</option>
          </select>
        </div>
      </div>

      <div className="libros-explorar-grid">
        {librosOrdenados.length > 0 ? (
          librosOrdenados.map((book) => (
            <BookCard key={book.id} book={book} />
          ))
        ) : (
          <p>No encontramos libros que coincidan con tu búsqueda.</p>
        )}
      </div>
    </section>
  );
}

export default LibrosExplorar;
