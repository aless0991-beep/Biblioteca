
import type { FormEvent } from "react";
import imagenPrincipal from "../assets/imagen-pricipal.png";

type PrincipalProps = {
  search: string;
  onSearchChange: (value: string) => void;
  onSearch: () => void;
};

function Principal({
  search,
  onSearchChange,
  onSearch,
}: PrincipalProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch();
  }

  return (
    <section className="grid min-h-[350px] grid-cols-1 items-center gap-5 overflow-hidden bg-[linear-gradient(110deg,#edf8ff,#d9f0ff)] px-[6%] py-[42px] md:grid-cols-[1.05fr_0.95fr]">
      <div
        className="relative z-[1] w-full max-w-[800px] bg-contain bg-right bg-no-repeat md:bg-[length:400px_auto]"
        style={{ backgroundImage: `url(${imagenPrincipal})` }}
      >
        <h1 className="mb-3 text-[clamp(40px,4.5vw,68px)] font-bold leading-[1.02] tracking-[-2px] text-[#10234e]">
          Alquila tu
          <br />
          próximo libro
        </h1>

        <p className="mb-[22px] text-[clamp(16px,1.8vw,25px)] leading-[1.35] text-[#506786]">
          Descubre historias, aprende nuevas ideas
          <br />
          y disfruta la lectura.
        </p>

        <form
          className="flex min-h-[58px] w-[400px] max-w-full items-center gap-3 rounded-[17px] border border-[#dce6f0] bg-white p-[5px] shadow-[0_5px_18px_rgba(32,83,120,0.06)]"
          onSubmit={handleSubmit}
        >
          <span
            className="pl-3 text-[26px] text-[#5a7192]"
            aria-hidden="true"
          >
            ⌕
          </span>

          <input
            className="w-full min-w-0 border-0 bg-transparent text-[#243958] outline-none placeholder:text-[#9aa8bc]"
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Busca por título, autor o tema..."
            aria-label="Buscar libros por título, autor o tema"
          />

          <button
            className="min-w-[70px] self-stretch rounded-xl border-0 bg-[#0876bd] text-[26px] text-white hover:bg-[#0665a3]"
            type="submit"
            aria-label="Buscar libros"
          >
            ⌕
          </button>
        </form>
      </div>
    </section>
  );
}

export default Principal;

