// Este arquivo é responsável por exibir o mapa dos pontos de coleta de água.
//
// Nele são realizadas as seguintes funcionalidades:
// - Exibição do mapa utilizando Leaflet e OpenStreetMap.
// - Leitura dos pontos de coleta por meio do serviço pontoService.js.
// - Criação de marcadores para cada ponto cadastrado.
// - Exibição de informações básicas ao clicar em um marcador.
// - Ajuste automático do mapa para visualizar todos os pontos.

// Importa os hooks necessários do React.
// useEffect executa ações quando valores mudam.
// useState guarda o texto digitado na busca.
import { useEffect, useState } from "react";

// Importa os componentes necessários da biblioteca React Leaflet.
//
// MapContainer: cria a área onde o mapa será exibido.
// TileLayer: carrega as imagens que formam o mapa.
// Marker: cria um marcador para representar um ponto de coleta.
// Popup: exibe uma janela com informações ao clicar em um marcador.
// useMap: permite acessar e controlar o mapa dentro de um componente.
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";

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

// Importa o hook responsável por obter a localização geográfica do usuário.
import useGeolocalizacao from "./useGeolocalizacao";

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

// Componente responsável por centralizar o mapa na localização do usuário.
function CentralizarLocalizacao({ localizacao }) {
  // Obtém acesso ao mapa criado pelo MapContainer.
  const mapa = useMap();

  // Executa uma ação quando a localização do usuário é atualizada.
  useEffect(() => {
    // Verifica se as coordenadas do usuário já estão disponíveis.
    if (localizacao) {
      // Centraliza o mapa na posição atual do usuário.
      // O número 16 representa o nível de aproximação.
      mapa.setView([localizacao.latitude, localizacao.longitude], 16);
    }
  }, [localizacao, mapa]);

  // Não precisa exibir elementos próprios na tela.
  return null;
}

// Cria uma função responsável por calcular a distância
// entre a localização atual do funcionário e um ponto de coleta.
//
// Ela recebe quatro informações:
// latitude1 e longitude1: coordenadas do funcionário.
// latitude2 e longitude2: coordenadas do ponto de coleta.
//
// O resultado será retornado em quilômetros.
function calcularDistancia(latitude1, longitude1, latitude2, longitude2) {
  // Define o raio médio da Terra em quilômetros.
  // Esse valor é utilizado na fórmula de Haversine.
  const raioTerra = 6371;

  // Converte a latitude do funcionário de graus para radianos.
  const lat1 = (latitude1 * Math.PI) / 180;

  // Converte a latitude do ponto de coleta de graus para radianos.
  const lat2 = (latitude2 * Math.PI) / 180;

  // Calcula a diferença entre as latitudes em radianos.
  const diferencaLat = ((latitude2 - latitude1) * Math.PI) / 180;

  // Calcula a diferença entre as longitudes em radianos.
  const diferencaLon = ((longitude2 - longitude1) * Math.PI) / 180;

  // Aplica a fórmula de Haversine para calcular
  // a distância entre as duas coordenadas geográficas.
  const a =
    Math.sin(diferencaLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(diferencaLon / 2) ** 2;

  // Calcula o valor necessário para obter a distância final.
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  // Multiplica pelo raio da Terra para obter a distância em quilômetros.
  const distancia = raioTerra * c;

  // Retorna a distância calculada.
  return distancia;
}

// Abre o Google Maps para mostrar o caminho até um ponto de coleta.
//
// A função recebe:
// - ponto: contém as coordenadas do ponto de coleta que será o destino.
// - localizacao: contém as coordenadas atuais do funcionário, caso o GPS esteja disponível.
function abrirComoChegar(ponto, localizacao) {
  // Define as coordenadas do ponto de coleta como destino.
  const destino = `${ponto.latitude},${ponto.longitude}`;

  // Cria os parâmetros necessários para abrir a rota no Google Maps.
  const parametros = new URLSearchParams({
    api: "1",
    destination: destino,
  });

  // Verifica se a localização do funcionário foi obtida pelo GPS.
  if (localizacao) {
    // Se estiver disponível, utiliza a posição do funcionário como origem.
    parametros.set(
      "origin",
      `${localizacao.latitude},${localizacao.longitude}`,
    );
  }

  // Monta o endereço do Google Maps com os parâmetros da rota.
  // Quando não há GPS disponível, o Google Maps poderá utilizar
  // a localização atual do dispositivo como ponto de partida.
  const url = `https://www.google.com/maps/dir/?${parametros.toString()}`;

  // Abre o Google Maps em uma nova aba do navegador.
  window.open(url, "_blank", "noopener,noreferrer");
}

// Cria o componente principal MapaPontos.
// Esse componente é responsável por reunir o mapa,
// os pontos de coleta e as informações exibidas nos marcadores.
function MapaPontos() {
  // Chama a função listarPontos() para obter os pontos de coleta.
  // Atualmente, essa função retorna os dados do arquivo pontos.json.
  // A variável pontos recebe a lista completa disponibilizada pelo serviço.
  const pontos = listarPontos();

  // Guarda o texto digitado pelo funcionário no campo de busca.
  const [busca, setBusca] = useState("");

  // Filtra os pontos conforme o nome ou código informado.
  const pontosFiltrados = pontos.filter((ponto) => {
    // Remove espaços extras e transforma o texto em letras minúsculas.
    // Isso permite pesquisar sem diferenciar letras maiúsculas e minúsculas.
    const termoBusca = busca.trim().toLowerCase();

    // Verifica se o nome do ponto contém o texto pesquisado.
    const nomeCorresponde = String(ponto.nome ?? "")
      .toLowerCase()
      .includes(termoBusca);

    // Verifica se o código do ponto contém o texto pesquisado.
    const codigoCorresponde = String(ponto.codigoPonto ?? "")
      .toLowerCase()
      .includes(termoBusca);

    // Mantém o ponto na lista se o nome ou o código corresponder à busca.
    return nomeCorresponde || codigoCorresponde;
  });

  // Utiliza o hook para acessar a localização, o carregamento,
  // possíveis erros e a função que solicita o GPS.
  const { localizacao, carregando, erro, obterLocalizacao } =
    useGeolocalizacao();

  // O return define os elementos que serão exibidos na página.

  return (
    <>
      {/* Botão que solicita a localização atual do usuário. */}
      <button onClick={obterLocalizacao}>Minha localização</button>

      {/* Campo utilizado para pesquisar pontos pelo nome ou código. */}
      <input
        type="text"
        placeholder="Buscar ponto pelo nome ou código..."
        value={busca}
        onChange={(evento) => setBusca(evento.target.value)}
      />

      {/* Informa quando nenhum ponto corresponde à pesquisa. */}
      {pontosFiltrados.length === 0 && <p>Nenhum ponto encontrado.</p>}
      {/* Informa quando o navegador está buscando a localização. */}
      {carregando && <p>Buscando sua localização...</p>}

      {/* Exibe uma mensagem caso aconteça algum erro. */}
      {erro && <p>{erro}</p>}

      {/* MapContainer cria a área principal do mapa. */}
      <MapContainer
        center={[-5.91, -35.26]}
        zoom={12}
        scrollWheelZoom={true}
        style={{ height: "70vh", width: "100%" }}
      >
        {/* Carrega as imagens que formam o mapa. */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Ajusta o mapa conforme os pontos encontrados na busca. */}
        <AjustarMapa pontos={pontosFiltrados} />

        {/* Centraliza o mapa quando a localização do usuário é obtida. */}
        <CentralizarLocalizacao localizacao={localizacao} />

        {/* Cria um marcador na posição atual do usuário. */}
        {localizacao && (
          <Marker position={[localizacao.latitude, localizacao.longitude]}>
            <Popup>Você está aqui!</Popup>
          </Marker>
        )}

        {/* Percorre todos os pontos recebidos pelo serviço. */}
        {pontos.map((ponto) => (
          <Marker key={ponto.id} position={[ponto.latitude, ponto.longitude]}>
            {/* Exibe as informações do ponto ao clicar no marcador. */}
            <Popup>
              {/* Mostra o nome do ponto de coleta. */}
              <strong>{ponto.nome}</strong>
              <br />
              {/* Mostra o tipo de água do ponto. */}
              Tipo de água: {ponto.tipoAgua}
              <br />
              {/* Mostra o status atual do ponto. */}
              Status: {ponto.status}
              <br />
              {/* Mostra a referência ou localização descritiva do ponto. */}
              Referência: {ponto.referencia}
              <br />
              {/* Abre o Google Maps para mostrar a rota até este ponto.
                Utiliza o GPS do funcionário como origem, se disponível.
                Caso contrário, o Google Maps poderá utilizar a localização
                atual do dispositivo. */}
              <button onClick={() => abrirComoChegar(ponto, localizacao)}>
                Como chegar
              </button>
              {/* Verifica se a localização do funcionário já foi obtida pelo GPS. */}
              {localizacao && (
                <>
                  <br />
                  {/* Exibe a distância entre o funcionário e o ponto de coleta. */}
                  Distância:{" "}
                  {(() => {
                    // Chama a função calcularDistancia() enviando:
                    // - Latitude do funcionário.
                    // - Longitude do funcionário.
                    // - Latitude do ponto de coleta.
                    // - Longitude do ponto de coleta.
                    const distancia = calcularDistancia(
                      localizacao.latitude,
                      localizacao.longitude,
                      Number(ponto.latitude),
                      Number(ponto.longitude),
                    );

                    // Se a distância for menor que 1 quilômetro,
                    // converte o resultado para metros.
                    if (distancia < 1) {
                      return `${Math.round(distancia * 1000)} metros`;
                    }

                    // Se a distância for igual ou maior que 1 quilômetro,
                    // mostra o resultado em quilômetros com duas casas decimais.
                    return `${distancia.toFixed(2)} km`;
                  })()}
                </>
              )}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </>
  );
}

// Exporta o componente MapaPontos.
// Isso permite que outros arquivos, como App.jsx,
// importem e utilizem o mapa na aplicação.
export default MapaPontos;
