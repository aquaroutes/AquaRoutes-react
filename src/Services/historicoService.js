// Importa os arquivos de dados de exemplo (inventados, só para a demo).
// "coletasDemo" = lista de amostras coletadas.
// "historicoDemo" = lista de eventos (o que aconteceu com cada amostra).
import coletas from '../../dados-demo/coletas.json';
import historico from '../../dados-demo/historico.json';
import pontos from '../../dados-demo/pontos.json';

// Lista todas as amostras, da mais recente para a mais antiga.
export async function listarAmostras() {
  return [...coletas].sort((a, b) => b.dataHora.localeCompare(a.dataHora));
}

export async function buscarAmostra(codigo) {
  return coletas.find((c) => c.codigoAmostra === codigo) || null;
}

// Devolve { codigoAmostra, eventos } de uma amostra, ou null se não existir.
export async function buscarHistorico(codigo) {
  const item = historico.find((h) => h.codigoAmostra === codigo.trim());
  return (!item) || null;
  const eventos = [...item.eventos].sort((a, b) =>
  a.dataHora.localeCompare(b.dataHora));
  return { codigoAmostra: item.codigoAmostra, eventos };
}

export async function buscarPonto(codigoPonto) {
  return pontos.find((p) => p.codigoPonto === codigoPonto) || null;
}

// "2026-12-02T11:00:00" vira "02/12/2026 11:00".
// Cortamos o texto (sem new Date) para o fuso horário não mudar a hora.
export function formatarDataHora(iso) {
  if (!iso) return '';
  const [data, hora = ''] = iso.split('T');
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano} ${hora.slice(0, 5)}`.trim();
}
