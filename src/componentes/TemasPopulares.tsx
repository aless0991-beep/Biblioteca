
import "./TemasPopulares.css";

type TemasPopularesProps = {
  categoriaSeleccionada: string;
  onCategoriaChange: (categoria: string) => void;
};

function TemasPopulares({
  categoriaSeleccionada,
  onCategoriaChange,
}: TemasPopularesProps) {
  const temas = [
    "Todos",
    "Desarrollo personal",
    "Ficción",
    "Tecnología",
    "Negocios",
    "Ciencia",
  ];

  return (
    <div className="temas-populares">
      {temas.map((tema) => (
        <button
          key={tema}
          type="button"
          onClick={() => onCategoriaChange(tema)}
          className={`tema-etiqueta ${
            categoriaSeleccionada === tema ? "tema-activo" : ""
          }`}
        >
          {tema}
        </button>
      ))}

      <button
        type="button"
        className="tema-etiqueta mas-categorias"
      >
        Más categorías
        <span className="flecha-temas">⌄</span>
      </button>
    </div>
  );
}

export default TemasPopulares;
