
import { useState } from "react";

import Navbar from "../componentes/Navbar";
import Principal from "../componentes/Principal";
import Beneficios from "../componentes/Beneficios";
import Destacados from "../componentes/Destacados";
import UserMenu from "../componentes/UserMenu";

import "../styles/Home.css";

function Home() {
  const [search, setSearch] = useState("");

  function handleSearch() {
    
  }

  return (
    <div className="home-page">
      <div className="browser-window">
        

        <Navbar />
        

        <main>
          <Principal
            search={search}
            onSearchChange={setSearch}
            onSearch={handleSearch}
          />

          <Beneficios />

          <Destacados search={search} />
        </main>
      </div>
    </div>
  );
}

export default Home;
