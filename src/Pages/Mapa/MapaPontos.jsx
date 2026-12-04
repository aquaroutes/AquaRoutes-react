
// Este arquivo é responsável por exibir o mapa dos pontos de coleta de água.
//
// Nele são realizadas as seguintes funcionalidades:
// - Exibição do mapa utilizando Leaflet e OpenStreetMap.
// - Leitura dos pontos de coleta por meio do serviço pontoService.js.
// - Criação de marcadores para cada ponto cadastrado.
// - Exibição de informações básicas ao clicar em um marcador.
// - Ajuste automático do mapa para visualizar todos os pontos.

// Importa o useEffect do React.
// Ele permite executar uma ação quando determinados valores mudam.
// Neste arquivo, será utilizado para ajustar a visualização do mapa.
import { useEffect } from "react";

// Importa os componentes necessários da biblioteca React Leaflet.
//
// MapContainer: cria a área onde o mapa será exibido.
// TileLayer: carrega as imagens que formam o mapa.
// Marker: cria um marcador para representar um ponto de coleta.
// Popup: exibe uma janela com informações ao clicar em um marcador.
// useMap: permite acessar e controlar o mapa dentro de um componente.
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

// Importa o arquivo CSS do Leaflet.
// Ele contém os estilos necessários para exibir corretamente o mapa,
// os marcadores, os popups e os controles de navegação.
import "leaflet/dist/leaflet.css";

// Importa a função listarPontos do serviço pontoService.js.
//
// Essa função é responsável por fornecer a lista de pontos de coleta.
// Atualmente, os dados são carregados do arquivo pontos.json.
// Futuramente, o serviço poderá buscar os dados pela API.
import { listarPontos } from "../../Services/pontoService";

// Cria um componente auxiliar chamado AjustarMapa.
//
// Sua responsabilidade é ajustar automaticamente a visualização do mapa
// para que todos os pontos de coleta sejam exibidos na tela.
//
// A propriedade pontos recebe a lista de pontos enviada pelo componente MapaPontos.
function AjustarMapa({ pontos }) {
  // useMap permite acessar o mapa criado pelo MapContainer.
  // A variável mapa será utilizada para controlar sua visualização.
  const mapa = useMap();

  // useEffect executa o ajuste quando a lista de pontos ou o mapa muda.
  useEffect(() => {
    // Verifica se existe pelo menos um ponto na lista.
    // Isso evita tentar ajustar o mapa quando não há coordenadas disponíveis.
    if (pontos.length > 0) {
      // Percorre a lista de pontos utilizando map().
      //
      // Para cada ponto, cria um novo par de coordenadas:
      // [latitude, longitude].
      //
      // O Leaflet utiliza essa ordem para posicionar os marcadores.
      const coordenadas = pontos.map((ponto) => [
        ponto.latitude,
        ponto.longitude,
      ]);

      // fitBounds ajusta o enquadramento do mapa para incluir
      // todas as coordenadas recebidas.
      //
      // padding adiciona um espaço de 30 pixels nas bordas,
      // evitando que os marcadores fiquem encostados nos limites do mapa.
      mapa.fitBounds(coordenadas, { padding: [30, 30] });
    }

    // Esta lista informa ao React quando o efeito deve ser executado novamente.
    // O ajuste será refeito caso a lista de pontos ou a instância do mapa mude.
  }, [pontos, mapa]);

  // Retorna null porque este componente não precisa exibir elementos na tela.
  // Ele apenas executa o ajuste da visualização do mapa.
  return null;
}

// Cria o componente principal MapaPontos.
//
// Esse componente é responsável por reunir o mapa,
// os pontos de coleta e as informações exibidas nos marcadores.
function MapaPontos() {
  // Chama a função listarPontos() para obter os pontos de coleta.
  //
  // Atualmente, essa função retorna os dados do arquivo pontos.json.
  // A variável pontos recebe a lista completa disponibilizada pelo serviço.
  const pontos = listarPontos();

  // O return define os elementos que serão exibidos na página.
  return (
    // MapContainer cria a área principal do mapa.
    <MapContainer
      // center define as coordenadas iniciais do mapa.
      // O primeiro valor representa a latitude.
      // O segundo valor representa a longitude.
      // Essa posição é utilizada inicialmente antes do ajuste automático.
      center={[-5.91, -35.26]}

      // zoom define o nível de aproximação inicial do mapa.
      // Quanto maior o número, mais aproximada será a visualização.
      zoom={12}

      // scrollWheelZoom permite aproximar e afastar o mapa
      // utilizando a roda de rolagem do mouse.
      // true significa que essa funcionalidade está ativada.
      scrollWheelZoom={true}

      // style define as dimensões da área do mapa.
      // height: "70vh" significa 70% da altura da área visível da tela.
      // width: "100%" significa que o mapa ocupará toda a largura disponível.
      style={{ height: "70vh", width: "100%" }}
    >
      {/* TileLayer carrega as imagens que formam o mapa. */}
      <TileLayer
        // attribution informa os créditos dos dados utilizados.
        // Neste caso, os dados cartográficos são fornecidos pelo OpenStreetMap.
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'

        // url informa o endereço utilizado para buscar as imagens do mapa.
        //
        // {s}: representa o servidor de imagens escolhido pelo Leaflet.
        // {z}: representa o nível de zoom.
        // {x}: representa a posição horizontal do bloco do mapa.
        // {y}: representa a posição vertical do bloco do mapa.
        //
        // O Leaflet substitui esses valores automaticamente
        // para carregar os blocos correspondentes à região visualizada.
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* AjustarMapa recebe a lista de pontos e enquadra o mapa
          para que todos os marcadores possam ser visualizados. */}
      <AjustarMapa pontos={pontos} />

      {/* pontos.map() percorre todos os pontos recebidos pelo serviço. */}
      {pontos.map((ponto) => (
        // Marker cria um marcador para representar cada ponto no mapa.
        <Marker
          // key identifica cada marcador de forma única para o React.
          // ponto.id é utilizado porque cada ponto possui seu próprio identificador.
          key={ponto.id}

          // position define a localização geográfica do marcador.
          // O primeiro valor é a latitude e o segundo é a longitude.
          position={[ponto.latitude, ponto.longitude]}
        >
          {/* Popup cria uma janela de informações.
              Ela aparece quando o usuário clica no marcador. */}
          <Popup>
            {/* Exibe o nome do ponto de coleta em destaque. */}
            <strong>{ponto.nome}</strong>

            {/* br quebra a linha para organizar as informações do popup. */}
            <br />

            {/* Exibe o tipo de água cadastrado para o ponto. */}
            Tipo de água: {ponto.tipoAgua}

            <br />

            {/* Exibe o status atual do ponto de coleta. */}
            Status: {ponto.status}

            <br />

            {/* Exibe a referência ou localização descritiva do ponto. */}
            Referência: {ponto.referencia}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

// Exporta o componente MapaPontos.
// Isso permite que outros arquivos, como App.jsx,
// importem e utilizem o mapa na aplicação.
export default MapaPontos;
