import { formatarDataHora } from '../../Services/historicoService';
import './LinhaDoTempo.css';

// Nomes bonitos para os campos que o contrato usa (o resto aparece como veio).
const NOME_DO_CAMPO = {
  ph: 'pH',
  cloroResidual: 'Cloro residual',
  turbidez: 'Turbidez',
  temperatura: 'Temperatura',
  observacoes: 'Observações',
};

// null (ainda não informado) aparece como "vazio".
const mostrar = (valor) => (valor === null || valor === undefined ? 'vazio' : String(valor));

// "eventos" é a lista que a ficha entrega, do mais antigo para o mais novo.
export default function LinhaDoTempo({ eventos }) {
  // Sem eventos: aviso simples.
  if (!eventos || eventos.length === 0) {
    return <p>Nenhum evento registrado.</p>;
  }

  // Invertemos para o mais recente ficar em cima. O "[...eventos]" faz uma cópia
  // para não estragar a lista original.
  const maisRecentePrimeiro = [...eventos].reverse();

  return (
    // <ol> = lista numerada; no CSS vira a "linha" do tempo.
    <ol className="timeline">
      {/* Para cada evento, desenha um item (<li>). */}
      {maisRecentePrimeiro.map((e, i) => (
        // "key" ajuda o React a saber qual item é qual.
        <li key={`${e.dataHora}-${i}`} className="timeline-evento">
          {/* QUANDO */}
          <small>{formatarDataHora(e.dataHora)}</small>
          {/* O QUÊ (ex.: "Resultado de pH informado") */}
          <strong>{e.acao}</strong>
          {/* QUEM */}
          <span>por {e.usuario}</span>
          {/* O QUE MUDOU: só aparece quando o evento alterou um campo. */}
          {e.campo && (
            <span className="timeline-mudanca">
              {NOME_DO_CAMPO[e.campo] ?? e.campo}: {mostrar(e.valorAnterior)} → {mostrar(e.valorNovo)}
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
