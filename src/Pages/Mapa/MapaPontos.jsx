
// Este arquivo é responsável por exibir o mapa dos pontos de coleta de água.
//
// Funcionalidades:
// - Exibição do mapa utilizando Leaflet e OpenStreetMap.
// - Leitura dos pontos por meio do serviço pontoService.js.
// - Marcadores coloridos conforme o status de cada ponto.
// - Exibição de informações ao clicar em um marcador.
// - Ajuste automático do mapa para visualizar os pontos.
// - Localização atual do funcionário por meio do GPS.
// - Cálculo da distância entre o funcionário e os pontos.
// - Navegação até os pontos utilizando o Google Maps.
// - Busca de pontos pelo nome ou código.
// - Filtros por tipo de água e status.
// - Seleção de coordenadas para cadastro por meio de clique no mapa.

import { useEffect, useState } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";

// Importa o Leaflet para criar marcadores personalizados.
import L from "leaflet";

// Importa os estilos necessários para exibir o mapa.
import "leaflet/dist/leaflet.css";

// Importa o serviço responsável por fornecer os pontos.
import { listarPontos } from "../../Services/pontoService";

// Importa o hook responsável pelo GPS.
import useGeolocalizacao from "./useGeolocalizacao";

// Cria marcadores coloridos conforme o status do ponto.
function criarIconeStatus(status) {
  // Define uma cor para cada status.
  const cores = {
    visitado_hoje: "#2eaf58", // Verde.
    pendente: "#3388ff", // Azul.
    atrasado: "#e53935", // Vermelho.
  };

  // Utiliza azul caso o status não seja reconhecido.
  const cor = cores[status] || "#3388ff";

  // Cria o marcador personalizado.
  return L.divIcon({
    className: "marcador-status",

    // Define a aparência circular do marcador.
    html: `
      <div style="
        background-color: ${cor};
        width: 18px;
        height: 18px;
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 1px 5px rgba(0, 0, 0, 0.5);
      "></div>
    `,

    // Define o tamanho e o posicionamento do marcador.
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  });
}

// Ajusta automaticamente o mapa para mostrar os pontos filtrados.
function AjustarMapa({ pontos, modoSelecao }) {
  // Obtém acesso ao mapa.
  const mapa = useMap();

  // Executa o ajuste quando a lista de pontos muda.
  useEffect(() => {
    // Não altera a visualização enquanto o usuário escolhe um local.
    if (modoSelecao) {
      return;
    }

    // Verifica se existem pontos para exibir.
    if (pontos.length > 0) {
      // Obtém as coordenadas de todos os pontos.
      const coordenadas = pontos.map((ponto) => [
        Number(ponto.latitude),
        Number(ponto.longitude),
      ]);

      // Ajusta o mapa para mostrar todos os pontos.
      mapa.fitBounds(coordenadas, { padding: [30, 30] });
    }
  }, [pontos, mapa, modoSelecao]);

  return null;
}

// Centraliza o mapa na localização atual do funcionário.
function CentralizarLocalizacao({ localizacao }) {
  // Obtém acesso ao mapa.
  const mapa = useMap();

  // Executa a centralização quando a localização muda.
  useEffect(() => {
    if (localizacao) {
      mapa.setView([localizacao.latitude, localizacao.longitude], 16);
    }
  }, [localizacao, mapa]);

  return null;
}

// Captura o clique no mapa para selecionar as coordenadas de um novo ponto.
function CapturarCliqueMapa({ modoSelecao, onSelecionarCoordenadas }) {
  // Escuta os eventos realizados no mapa.
  useMapEvents({
    // Executa esta função quando o usuário clica no mapa.
    click(evento) {
      // Só seleciona coordenadas quando o modo de seleção está ativo.
      if (!modoSelecao || !onSelecionarCoordenadas) {
        return;
      }

      // Obtém a latitude e a longitude do local clicado.
      const coordenadas = {
        latitude: evento.latlng.lat,
        longitude: evento.latlng.lng,
      };

      // Envia as coordenadas para o componente principal.
      onSelecionarCoordenadas(coordenadas);
    },
  });

  return null;
}

// Calcula a distância entre o funcionário e um ponto de coleta.
// Utiliza a fórmula de Haversine e retorna o resultado em quilômetros.
function calcularDistancia(latitude1, longitude1, latitude2, longitude2) {
  // Define o raio médio da Terra em quilômetros.
  const raioTerra = 6371;

  // Converte as latitudes de graus para radianos.
  const lat1 = (latitude1 * Math.PI) / 180;
  const lat2 = (latitude2 * Math.PI) / 180;

  // Calcula as diferenças entre as coordenadas.
  const diferencaLat = ((latitude2 - latitude1) * Math.PI) / 180;
  const diferencaLon = ((longitude2 - longitude1) * Math.PI) / 180;

  // Aplica a fórmula de Haversine.
  const a =
    Math.sin(diferencaLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(diferencaLon / 2) ** 2;

  // Calcula o valor necessário para obter a distância.
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  // Calcula a distância final em quilômetros.
  return raioTerra * c;
}

// Abre o Google Maps para mostrar a rota até um ponto de coleta.
function abrirComoChegar(ponto, localizacao) {
  // Define as coordenadas do ponto como destino.
  const destino = `${ponto.latitude},${ponto.longitude}`;

  // Cria os parâmetros da rota.
  const parametros = new URLSearchParams({
    api: "1",
    destination: destino,
  });

  // Se o GPS estiver disponível, utiliza a localização como origem.
  if (localizacao) {
    parametros.set(
      "origin",
      `${localizacao.latitude},${localizacao.longitude}`,
    );
  }

  // Monta o endereço do Google Maps.
  const url = `https://www.google.com/maps/dir/?${parametros.toString()}`;

  // Abre a rota em uma nova aba.
  window.open(url, "_blank", "noopener,noreferrer");
}

// Componente principal responsável por exibir o mapa.
function MapaPontos({
  modoSelecao = false,
  onSelecionarCoordenadas,
}) {
  // Obtém a lista completa de pontos disponibilizada pelo serviço.
  const pontos = listarPontos();

  // Guarda o texto digitado no campo de busca.
  const [busca, setBusca] = useState("");

  // Guarda o tipo de água selecionado.
  const [filtroTipoAgua, setFiltroTipoAgua] = useState("");

  // Guarda o status selecionado.
  const [filtroStatus, setFiltroStatus] = useState("");

  // Filtra os pontos conforme a busca e os filtros selecionados.
  const pontosFiltrados = pontos.filter((ponto) => {
    // Remove espaços extras e transforma a pesquisa em letras minúsculas.
    const termoBusca = busca.trim().toLowerCase();

    // Verifica se o nome corresponde à pesquisa.
    const nomeCorresponde = String(ponto.nome ?? "")
      .toLowerCase()
      .includes(termoBusca);

    // Verifica se o código corresponde à pesquisa.
    const codigoCorresponde = String(ponto.codigoPonto ?? "")
      .toLowerCase()
      .includes(termoBusca);

    // Verifica se o tipo de água corresponde ao filtro.
    const tipoAguaCorresponde =
      filtroTipoAgua === "" || ponto.tipoAgua === filtroTipoAgua;

    // Verifica se o status corresponde ao filtro.
    const statusCorresponde =
      filtroStatus === "" || ponto.status === filtroStatus;

    // O ponto precisa corresponder à busca e aos dois filtros.
    return (
      (nomeCorresponde || codigoCorresponde) &&
      tipoAguaCorresponde &&
      statusCorresponde
    );
  });

  // Obtém os dados e as funções do hook de geolocalização.
  const { localizacao, carregando, erro, obterLocalizacao } =
    useGeolocalizacao();

  return (
    <>
      {/* Informa ao usuário quando o mapa está no modo de seleção. */}
      {modoSelecao && (
        <p>
          Clique no local desejado do mapa para selecionar as coordenadas
          do novo ponto.
        </p>
      )}

      {/* Botão que solicita a localização atual do usuário. */}
      <button onClick={obterLocalizacao}>Minha localização</button>

      {/* Campo de busca por nome ou código do ponto. */}
      <input
        type="text"
        placeholder="Buscar ponto pelo nome ou código..."
        value={busca}
        onChange={(evento) => setBusca(evento.target.value)}
      />

      {/* Filtro para selecionar o tipo de água. */}
      <label htmlFor="filtroTipoAgua">Filtrar por tipo de água:</label>

      <select
        id="filtroTipoAgua"
        value={filtroTipoAgua}
        onChange={(evento) => setFiltroTipoAgua(evento.target.value)}
      >
        <option value="">Todos os tipos</option>
        <option value="tratada">Tratada</option>
        <option value="bruta">Bruta</option>
        <option value="poco">Poço</option>
      </select>

      {/* Filtro para selecionar o status dos pontos. */}
      <label htmlFor="filtroStatus">Filtrar por status:</label>

      <select
        id="filtroStatus"
        value={filtroStatus}
        onChange={(evento) => setFiltroStatus(evento.target.value)}
      >
        <option value="">Todos os status</option>
        <option value="pendente">Pendente</option>
        <option value="atrasado">Atrasado</option>
        <option value="visitado_hoje">Visitado hoje</option>
      </select>

      {/* Informa quando nenhum ponto corresponde à pesquisa. */}
      {pontosFiltrados.length === 0 && <p>Nenhum ponto encontrado.</p>}

      {/* Informa quando o navegador está buscando a localização. */}
      {carregando && <p>Buscando sua localização...</p>}

      {/* Exibe uma mensagem caso aconteça algum erro no GPS. */}
      {erro && <p>{erro}</p>}

      {/* Cria a área principal do mapa. */}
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

        {/* Ajusta o mapa para mostrar os pontos encontrados. */}
        <AjustarMapa
          pontos={pontosFiltrados}
          modoSelecao={modoSelecao}
        />

        {/* Centraliza o mapa quando a localização é obtida. */}
        <CentralizarLocalizacao localizacao={localizacao} />

        {/* Escuta o clique no mapa quando o modo de seleção está ativo. */}
        <CapturarCliqueMapa
          modoSelecao={modoSelecao}
          onSelecionarCoordenadas={onSelecionarCoordenadas}
        />

        {/* Cria um marcador na posição atual do funcionário. */}
        {localizacao && (
          <Marker position={[localizacao.latitude, localizacao.longitude]}>
            <Popup>Você está aqui!</Popup>
          </Marker>
        )}

        {/* Percorre os pontos e cria um marcador para cada um. */}
        {pontosFiltrados.map((ponto) => (
          <Marker
            key={ponto.id}
            position={[Number(ponto.latitude), Number(ponto.longitude)]}
            // Define a cor do marcador conforme o status do ponto.
            icon={criarIconeStatus(ponto.status)}
          >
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

              {/* Mostra a referência do ponto. */}
              Referência: {ponto.referencia}
              <br />

              {/* Abre o Google Maps para mostrar a rota até o ponto. */}
              <button onClick={() => abrirComoChegar(ponto, localizacao)}>
                Como chegar
              </button>

              {/* Exibe a distância somente quando o GPS está disponível. */}
              {localizacao && (
                <>
                  <br />
                  Distância:{" "}
                  {(() => {
                    // Calcula a distância entre o funcionário e o ponto.
                    const distancia = calcularDistancia(
                      localizacao.latitude,
                      localizacao.longitude,
                      Number(ponto.latitude),
                      Number(ponto.longitude),
                    );

                    // Mostra em metros quando a distância for menor que 1 km.
                    if (distancia < 1) {
                      return `${Math.round(distancia * 1000)} metros`;
                    }

                    // Mostra em quilômetros quando a distância for maior ou igual a 1 km.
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

// Exporta o componente para ser utilizado em outros arquivos.
export default MapaPontos;
