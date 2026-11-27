import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import ExplorarPage from "./pages/ExplorarPag";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/explorar" element={<ExplorarPage />} />
    </Routes>
  );
}

export default App;