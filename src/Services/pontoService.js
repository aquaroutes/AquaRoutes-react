// Este arquivo será responsável por organizar o acesso aos dados dos pontos de coleta.
//
// Nele será implementado:
// - A leitura dos pontos disponíveis na pasta dados-demo.
// - A função para listar todos os pontos de coleta.
// - A organização dos dados para utilização no mapa.
// - Futuramente, a comunicação com a API para cadastrar e consultar pontos.


// Importa os pontos demonstrativos do arquivo JSON.
// O caminho sobe duas pastas (Services -> src -> raiz) e entra em dados-demo.
import pontosDemo from "../../dados-demo/pontos.json";
// Retorna a lista de pontos disponíveis.
export function listarPontos() {
  return pontosDemo;
}
