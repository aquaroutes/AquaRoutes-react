import { useState } from "react";
import { buscarHistorico } from "../../Services/historicoService";

export default function ListaHistorico() {
  const [codigo, setCodigo] = useState("");
  const [resultado, setResultado] = useState(null);
  const [naoEncontrado, setNaoEncontrado] = useState(false);

  async function buscar() {
    if (!codigo.trim()) return;
    const r = await await buscarHistorico(codigo);
    setResultado(r);
    setNaoEncontrado(!r);
  }
  return (
    <div>
      <h1>Histórico da Amostra</h1>
      <input
        value={codigo}
        onChange={(e) => setCodigo(e.target.value)}
        placeholder="AQR-20261125-P01-001"
      />
      <button onClick={buscar}>Buscar</button>

      {naoEncontrado && <p>Amostra não encontrada</p>}

      {resultado && (
        <ul>
          {[...resultado.eventos].reverse().map((e, i) => (
            <li key={i}>
              {new Date(e.dataHora).toLocaleString("pt-BR")} - {e.usuario}:{" "}
              {e.acao}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
