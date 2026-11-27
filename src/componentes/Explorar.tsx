
import Categoria from "./Categoria";
import Disponibilidad from "./Disponibilidad";
import "./Explorar.css";


function Explorar() {
  return (
    <aside className="filtro-explorar">
      <h2>Filtros</h2>

      <section className="filtro-seccion">
        <h3>Categorías</h3>
        <Categoria icon={'※'} nombre={'Todos'} cantidad={248} />
        <Categoria icon={'🚹'} nombre={'Desarrollo personal'} cantidad={42} />
        <Categoria icon={'⚡'} nombre={'Ficcion'} cantidad={36} />
        <Categoria icon={'💻'} nombre={'Tecnologia'} cantidad={28} />
        <Categoria icon={'🧪'} nombre={'Ciencia'} cantidad={24} />
        <Categoria icon={'💰'} nombre={'Negocios'} cantidad={22} />
        <Categoria icon={'⚕️'} nombre={'Salud y Bienestar'} cantidad={20} />
        <Categoria icon={'🔄️'} nombre={'Historia'} cantidad={18} />
        <Categoria icon={'🌾'} nombre={'Espiritualidad'} cantidad={16} />
      </section>

      <section className="filtro-seccion">
        <h3>Disponibilidad</h3>
        <Disponibilidad nombre={'Solo disponibles'} cantidad={186}/>
        <Disponibilidad nombre={'Incluir no disponibles'} cantidad={246}/>
      </section>

      <section className="filtro-seccion">
        <h3>Idioma</h3>
        <Disponibilidad nombre={'Español'} cantidad={186}/>
        <Disponibilidad nombre={'Ingles'} cantidad={246}/>
        <Disponibilidad nombre={'Otros'} cantidad={186}/>
        
      </section>
    </aside>
  );
}

export default Explorar;
