// O QUE É: a "ficha digital" de UMA amostra. É a tela que abre quando alguém
// escaneia o QR Code da amostra (endereço /amostra/CODIGO).
// Mostra: código em destaque, local, data e hora, responsável, tipo de água,
// resultados (ou "aguardando resultado") e a linha do tempo de alterações.
// =====================================================================
import { useEffect, useState } from 'react';
import {
  buscarAmostra,
  buscarHistorico,
  buscarPonto,
  formatarDataHora,
} from '../../Services/historicoService';
import { navegar } from '../../navegacao';
import LinhaDoTempo from './LinhaDoTempo.jsx';
import './FichaAmostra.css';

// O contrato guarda "poco" sem acento; aqui mostramos o nome bonito.
const NOME_TIPO_AGUA = { tratada: 'Tratada', bruta: 'Bruta', poco: 'Poço' };

// Os 4 resultados medidos, na ordem em que aparecem na ficha.
// "chave" é o nome do campo em resultados (como no contrato).
// A unidade só é mostrada onde ela é certa (temperatura em °C).
const RESULTADOS = [
  { chave: 'ph', nome: 'pH' },
  { chave: 'cloroResidual', nome: 'Cloro residual' },
  { chave: 'turbidez', nome: 'Turbidez' },
  { chave: 'temperatura', nome: 'Temperatura', unidade: '°C' },
];

// "codigo" vem do endereço (/amostra/CODIGO), entregue pelo App.jsx.
export default function FichaAmostra({ codigo }) {
  // Guardamos tudo junto com o código a que pertence. Assim, se o código mudar,
  // nunca mostramos dados de outra amostra por engano.
  // dados = { codigo, ficha, historico, ponto }   (ficha = null quando não existe)
  const [dados, setDados] = useState(null);

  // Busca a ficha, o histórico e o ponto quando a tela abre (ou o código muda).
  useEffect(() => {
    let cancelado = false; // se a tela fechar antes de terminar, não atualiza nada
    async function carregar() {
      const [ficha, historico] = await Promise.all([buscarAmostra(codigo), buscarHistorico(codigo)]);
      const ponto = ficha ? await buscarPonto(ficha.pontoId) : null;
      if (!cancelado) setDados({ codigo, ficha, historico, ponto });
    }
    carregar();
    return () => {
      cancelado = true;
    };
  }, [codigo]);

  // ---------- Avisos antes de mostrar a ficha ----------
  if (!dados || dados.codigo !== codigo) {
    return <p className="ficha ficha-aviso">Carregando ficha…</p>;
  }
  // Amostra inexistente (QR de outro sistema ou código errado): mensagem do contrato.
  if (!dados.ficha) {
    return (
      <main className="ficha">
        <button type="button" className="ficha-voltar" onClick={() => navegar('/')}>
          ← Voltar ao histórico
        </button>
        <p className="ficha-erro">Amostra não encontrada.</p>
        <p className="ficha-aviso">Confira o código: {codigo}</p>
      </main>
    );
  }

  const { ficha, historico, ponto } = dados;
  // Sem nenhum resultado informado ainda?
  const semResultados = RESULTADOS.every((r) => ficha.resultados[r.chave] === null);

  return (
    <main className="ficha">
      <button type="button" className="ficha-voltar" onClick={() => navegar('/')}>
        ← Voltar ao histórico
      </button>

      {/* CÓDIGO em destaque */}
      <p className="ficha-rotulo">Amostra</p>
      <h1 className="ficha-codigo">{ficha.codigoAmostra}</h1>

      {/* DADOS DA COLETA: um quadro com pares "rótulo: valor" */}
      <section className="ficha-bloco">
        <h2>Coleta</h2>
        <dl>
          <dt>Local</dt>
          <dd>
            {/* Nome do ponto (se achou) com o código; senão só o código */}
            {ponto ? `${ponto.nome} (${ficha.pontoId})` : `Ponto ${ficha.pontoId}`}
            {ponto?.referencia && <small>{ponto.referencia}</small>}
            {/* Localização do abastecimento: só aparece o que foi preenchido */}
            {[ficha.municipioLocalidade, ficha.sistemaAbastecimento, ficha.setorAbastecimento, ficha.endereco]
              .filter(Boolean)
              .map((texto) => (
                <small key={texto}>{texto}</small>
              ))}
          </dd>
          <dt>Data e hora</dt>
          <dd>{formatarDataHora(ficha.dataHora)}</dd>
          <dt>Responsável</dt>
          <dd>{ficha.responsavel}</dd>
          <dt>Tipo de água</dt>
          <dd>{NOME_TIPO_AGUA[ficha.tipoAgua] ?? ficha.tipoAgua}</dd>
          {ficha.observacoes && (
            <>
              <dt>Observações</dt>
              <dd>{ficha.observacoes}</dd>
            </>
          )}
        </dl>
      </section>

      {/* RESULTADOS: cada medida, ou "aguardando resultado" quando ainda é null */}
      <section className="ficha-bloco">
        <h2>Resultados</h2>
        {semResultados && <p className="ficha-aguardando">Aguardando resultado</p>}
        <dl>
          {RESULTADOS.map((r) => {
            const valor = ficha.resultados[r.chave];
            return (
              <div key={r.chave} className="ficha-resultado">
                <dt>{r.nome}</dt>
                <dd className={valor === null ? 'ficha-pendente' : ''}>
                  {valor === null ? 'aguardando resultado' : `${valor}${r.unidade ? ` ${r.unidade}` : ''}`}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      {/* LINHA DO TEMPO: quem mudou o quê e quando, do mais recente para o mais antigo */}
      <section className="ficha-bloco">
        <h2>Linha do tempo</h2>
        {historico ? <LinhaDoTempo eventos={historico.eventos} /> : <p>Histórico não encontrado.</p>}
      </section>
    </main>
  );
}