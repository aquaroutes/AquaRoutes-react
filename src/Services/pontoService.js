
// Este arquivo é responsável por organizar o acesso aos dados dos pontos de coleta.
//
<<<<<<< HEAD
// Nele será implementado:
// - A leitura dos pontos disponíveis na pasta dados-demo.
// - A função para listar todos os pontos de coleta.
// - A organização dos dados para utilização no mapa.

// - Futuramente, a comunicação com a API para cadastrar e consultar pontos.

=======
// Nele são realizadas as seguintes funcionalidades:
// - Leitura dos pontos demonstrativos do arquivo JSON.
// - Listagem dos pontos cadastrados.
// - Cadastro temporário de novos pontos utilizando localStorage.
// - Preparação para uma futura integração com a API.

// Importa os pontos demonstrativos do arquivo JSON.
import pontosDemo from "../../dados-demo/pontos.json";

// Define a chave utilizada para armazenar os novos pontos no navegador.
const CHAVE_PONTOS = "aquaroutes_pontos_cadastrados";

// Recupera os pontos cadastrados temporariamente no navegador.
function obterPontosSalvos() {
  try {
    // Busca os dados armazenados no localStorage.
    const dadosSalvos = localStorage.getItem(CHAVE_PONTOS);

    // Se não houver dados salvos, retorna uma lista vazia.
    return dadosSalvos ? JSON.parse(dadosSalvos) : [];
  } catch (erro) {
    // Caso aconteça algum problema na leitura, retorna uma lista vazia.
    console.error("Erro ao recuperar os pontos cadastrados:", erro);
    return [];
  }
}

// Retorna todos os pontos disponíveis para utilização no mapa.
export function listarPontos() {
  // Recupera os pontos que foram cadastrados pelo formulário.
  const pontosSalvos = obterPontosSalvos();

  // Junta os pontos demonstrativos com os novos pontos cadastrados.
  return [...pontosDemo, ...pontosSalvos];
}

// Cadastra um novo ponto de coleta no armazenamento temporário.
export function cadastrarPonto(dadosPonto) {
  // Recupera todos os pontos, incluindo os demonstrativos e os salvos.
  const pontosAtuais = listarPontos();

  // Identifica o maior ID utilizado para gerar o próximo.
  const maiorId = pontosAtuais.reduce((maior, ponto) => {
    return Math.max(maior, Number(ponto.id) || 0);
  }, 0);

  // Identifica o maior código P utilizado nos pontos existentes.
  const maiorCodigo = pontosAtuais.reduce((maior, ponto) => {
    const numeroCodigo = Number(
      ponto.codigoPonto?.replace("P", ""),
    );

    return Math.max(maior, numeroCodigo || 0);
  }, 0);

  // Organiza os dados do novo ponto seguindo o padrão do projeto.
  const novoPonto = {
    ...dadosPonto,
    id: String(maiorId + 1),
    codigoPonto: `P${String(maiorCodigo + 1).padStart(2, "0")}`,
  };

  // Adiciona o novo ponto à lista dos pontos já salvos.
  const pontosSalvos = obterPontosSalvos();
  pontosSalvos.push(novoPonto);

  // Salva a lista atualizada no armazenamento do navegador.
  localStorage.setItem(CHAVE_PONTOS, JSON.stringify(pontosSalvos));

  // Retorna o ponto cadastrado.
  return novoPonto;
}
>>>>>>> origin/lavinia-mapa
