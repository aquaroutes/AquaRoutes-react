// ---------------------------------------------------------------------
// Busca os dados do histórico. Hoje lê os arquivos de teste (src/dados-demo);
// na semana 5 só este arquivo muda para chamar a API.
// =====================================================================

// Importa os arquivos de dados de exemplo (inventados, só para a demo).
// "coletasDemo" = lista de amostras coletadas.
// "historicoDemo" = lista de eventos (o que aconteceu com cada amostra).
import coletas from '../dados-demo/coletas.json';
import historico from '../dados-demo/historico.json';

// Lista todas as amostras, da mais recente para a mais antiga.
export async function listarAmostras() {
  return [...coletas].sort((a, b) => b.dataHora.localeCompare(a.dataHora));
}

// Devolve { codigoAmostra, eventos } de uma amostra, ou null se não existir.
export async function buscarHistorico(codigo) {
  const item = historico.find((h) => h.codigoAmostra === codigo.trim());
  return item || null;
}

// "2026-12-02T11:00:00" vira "02/12/2026 11:00".
// Cortamos o texto (sem new Date) para o fuso horário não mudar a hora.
export function formatarDataHora(iso) {
  if (!iso) return '';
  const [data, hora = ''] = iso.split('T');
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano} ${hora.slice(0, 5)}`.trim();
}
