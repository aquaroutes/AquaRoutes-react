// Este arquivo será responsável por exibir o mapa de pontos de coleta de água.
//
// Nele será implementado:
// - A exibição do mapa utilizando Leaflet e OpenStreetMap.
// - A leitura dos pontos de coleta cadastrados.
// - A criação de marcadores para cada ponto.
// - A exibição de informações básicas ao clicar em um marcador.

// Importa o componente MapContainer, responsável por criar a área do mapa.
// Importa o componente TileLayer, responsável por carregar as imagens do mapa.
import { MapContainer, TileLayer } from "react-leaflet";

// Importa o arquivo CSS do Leaflet.
// Esse arquivo contém os estilos necessários para exibir o mapa corretamente.
import "leaflet/dist/leaflet.css";

// Cria o componente MapaPontos.
// Um componente React é uma parte da interface que pode ser reutilizada.
function MapaPontos() {
  // O return define o que será exibido na tela quando o componente for chamado.
  return (
    // MapContainer cria o espaço onde o mapa será apresentado.
    <MapContainer
      // center define a posição inicial do mapa.
      // O primeiro número representa a latitude.
      // O segundo número representa a longitude.
      // Estas coordenadas são provisórias e serão ajustadas conforme os pontos demo.
      center={[-5.91, -35.26]}
      // zoom define o nível de aproximação inicial do mapa.
      // Quanto maior o número, mais aproximada será a visualização.
      zoom={12}
      // scrollWheelZoom permite aproximar e afastar o mapa usando a roda do mouse.
      // true significa que essa funcionalidade está ativada.
      scrollWheelZoom={true}
      // style define a aparência e as dimensões da área do mapa.
      // height: "70vh" significa que o mapa ocupará 70% da altura da tela.
      // width: "100%" significa que ocupará toda a largura disponível.
      style={{ height: "70vh", width: "100%" }}
    >
      {/* TileLayer carrega as imagens que formam o mapa. */}
      <TileLayer
        // attribution informa os créditos dos dados utilizados pelo OpenStreetMap.
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        // url informa o endereço de onde serão carregadas as imagens do mapa.
        // O OpenStreetMap fornece essas imagens gratuitamente para uso conforme seus termos.
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Fecha o componente MapContainer. */}
    </MapContainer>
  );
}

// Exporta o componente para que ele possa ser importado e utilizado em outras páginas.
export default MapaPontos;
