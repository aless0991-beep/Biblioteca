import "./Beneficios.css";
const beneficios = [
  {
    icon: "📚",
    title: "Miles de libros",
    description: "para todos los intereses",
  },
  {
    icon: "💡",
    title: "Alquila y lee",
    description: "de forma fácil y segura",
  },
  {
    icon: "⚙️",
    title: "Construye",
    description: "un mejor mañana",
  },
];

function Beneficios() {
  return (
    <section className="benefits" aria-label="Beneficios">
      {beneficios.map((beneficio) => (
        <article className="benefit" key={beneficio.title}>
          <span className="benefit-icon" aria-hidden="true">
            {beneficio.icon}
          </span>

          <div>
            <h3>{beneficio.title}</h3>
            <p>{beneficio.description}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

export default Beneficios;
