
import "./BuscadorExplorar.css";

type BuscadorExplorarProps = {
  busqueda: string;
  onBusquedaChange: (valor: string) => void;
};

function BuscadorExplorar({
  busqueda,
  onBusquedaChange,
}: BuscadorExplorarProps) {
  return (
    <div className="buscador-explorar">
      <div className="buscador-campo">
        <span className="buscador-icono">⌕</span>

        <input
          type="search"
          placeholder="Buscar por título, autor o tema..."
          value={busqueda}
          onChange={(e) => onBusquedaChange(e.target.value)}
        />
      </div>

      <button className="boton-filtros" type="button">
        <span>⁝</span>
        Filtros
      </button>
    </div>
  );
}

export default BuscadorExplorar;
