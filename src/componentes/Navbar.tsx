
import { Link } from "react-router";
import UserMenu from "./UserMenu";

function Navbar() {
  return (
    <header className="flex min-h-[72px] items-center justify-between gap-[30px] border-b border-[#edf1f5] bg-white px-[5.5%] py-3">

      {/* Logo y nombre Biblioteca */}
      <a
        className="flex items-center gap-[10px] text-[22px] font-bold text-[#14264f] no-underline"
        href="/"
        aria-label="Biblioteca, inicio"
      >
        <span className="text-[#2878b8]" aria-hidden="true">
          📖
        </span>
        <span>Biblioteca</span>
      </a>

      {/* Enlaces de navegación */}
      <nav
        className="flex items-center gap-[30px]"
        aria-label="Navegación principal"
      >
        <a
          className="text-[15px] font-bold text-[#2878b8] no-underline"
          href="/"
        >
          Inicio
        </a>

        <Link
          className="text-[15px] text-[#43516b] no-underline hover:font-bold hover:text-[#2878b8]"
          to="/explorar"
        >
          Explorar
        </Link>

        <a
          className="text-[15px] text-[#43516b] no-underline hover:font-bold hover:text-[#2878b8]"
          href="#prestamos"
        >
          Mis préstamos
        </a>
      </nav>

      {/* Iconos y menú de usuario */}
      <div className="flex shrink-0 items-center justify-end gap-5">

        <button
          className="flex h-[38px] w-[38px] items-center justify-center rounded-full border-0 bg-transparent p-0 text-[22px] text-[#2878b8] hover:bg-[#f0f6fa]"
          aria-label="Buscar"
        >
          🔎
        </button>

        <button
          className="flex h-[38px] w-[38px] items-center justify-center rounded-full border-0 bg-transparent p-0 text-[22px] text-[#2878b8] hover:bg-[#f0f6fa]"
          aria-label="Notificaciones"
        >
          🔔
        </button>

        <UserMenu />
      </div>

    </header>
  );
}

export default Navbar;

