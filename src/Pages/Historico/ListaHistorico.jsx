// Tela "Histórico de amostras": lista todas as amostras, filtra pelo código
// enquanto a pessoa digita e mostra os eventos (histórico) da amostra escolhida.
import { useEffect, useMemo, useState } from 'react';
import {
  listarAmostras,
  buscarHistorico,
  formatarDataHora,
} from '../../Services/historicoService';
import './ListaHistorico.css';

export default function ListaHistorico() {
  const [amostras, setAmostras] = useState([]); // todas as amostras
  const [busca, setBusca] = useState(''); // texto digitado
  const [escolhida, setEscolhida] = useState(null); // código em que a pessoa tocou
  const [historico, setHistorico] = useState(null); // { codigo, eventos } da amostra aberta

  // Ao abrir a tela, carrega a lista uma vez.
  useEffect(() => {
    let cancelado = false;
    listarAmostras().then((lista) => {
      if (!cancelado) setAmostras(lista);
    });
    return () => {
      cancelado = true;
    };
  }, []);

  // Mostra só as amostras que combinam com o texto digitado (código ou ponto).
  const filtradas = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return amostras;
    return amostras.filter(
      (a) =>
        a.codigoAmostra.toLowerCase().includes(termo) ||
        a.pontoId.toLowerCase().includes(termo),
    );
  }, [amostras, busca]);

  // Qual amostra fica aberta: a que a pessoa tocou ou, se a busca deixou
  // só uma, essa mesma (assim "digitar o código" já mostra o histórico).
  const codigoAberto =
    escolhida && filtradas.some((a) => a.codigoAmostra === escolhida)
      ? escolhida
      : filtradas.length === 1 && busca.trim()
        ? filtradas[0].codigoAmostra
        : null;

  // Busca o histórico sempre que a amostra aberta muda.
  useEffect(() => {
    if (!codigoAberto) return;
    let cancelado = false;
    buscarHistorico(codigoAberto).then((h) => {
      if (!cancelado) setHistorico({ codigo: codigoAberto, eventos: h ? h.eventos : null });
    });
    return () => {
      cancelado = true;
    };
  }, [codigoAberto]);

  // Tocar abre; tocar de novo fecha.
  function alternar(codigo) {
    setEscolhida((atual) => (atual === codigo ? null : codigo));
  }

  return (
    <main className="historico">
      <h1>Histórico de amostras</h1>

      <input
        type="search"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        placeholder="Buscar código, ex.: AQR-20261125-P01-001"
        aria-label="Buscar pelo código da amostra"
      />

      <p className="hist-contagem">
        {filtradas.length} {filtradas.length === 1 ? 'amostra' : 'amostras'}
      </p>

      {filtradas.length === 0 && <p>Amostra não encontrada.</p>}

      <ul className="hist-lista">
        {filtradas.map((a) => {
          const aberta = a.codigoAmostra === codigoAberto;
          // Só usa o histórico guardado se for mesmo desta amostra.
          const dados = aberta && historico?.codigo === a.codigoAmostra ? historico : null;
          return (
            <li key={a.codigoAmostra} className="hist-item">
              <button type="button" onClick={() => alternar(a.codigoAmostra)} aria-expanded={aberta}>
                <strong>{a.codigoAmostra}</strong>
                <span>
                  {formatarDataHora(a.dataHora)} · Ponto {a.pontoId} · {a.responsavel}
                </span>
              </button>

              {aberta && (
                <div className="hist-detalhe">
                  {!dados && <p>Carregando histórico…</p>}
                  {dados && !dados.eventos && <p>Histórico não encontrado.</p>}
                  {dados?.eventos && (
                    <ul className="hist-eventos">
                      {/* O mais recente aparece primeiro */}
                      {[...dados.eventos].reverse().map((e, i) => (
                        <li key={i}>
                          {formatarDataHora(e.dataHora)} - {e.usuario}: {e.acao}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}