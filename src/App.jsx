import { useState } from "react";
import FormularioColeta from "./Pages/Coletas/FormularioColeta";
import ColetasPendentes from "./Pages/Coletas/ColetasPendentes";

export default function App() {
  const [pagina, setPagina] = useState("formulario");

  return (
    <main>
      <nav>
        <button onClick={() => setPagina("formulario")}>
          Nova coleta
        </button>

        <button onClick={() => setPagina("pendentes")}>
          Coletas pendentes
        </button>
      </nav>

      {pagina === "formulario" ? (
        <FormularioColeta />
      ) : (
        <ColetasPendentes />
      )}
    </main>
  );
}