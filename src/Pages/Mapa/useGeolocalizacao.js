
// Este arquivo é responsável por obter a localização geográfica do usuário.
//
// Nele são implementados:
// - O acesso à localização do dispositivo utilizando a API de Geolocalização.
// - A obtenção da latitude e longitude atuais.
// - O controle do estado de carregamento.
// - O tratamento dos possíveis erros de localização.
// - O retorno das coordenadas para utilização no mapa.

// Importa o useState do React para armazenar e atualizar informações.

import { useState } from "react";

// Hook responsável por obter e controlar a localização geográfica do usuário.
function useGeolocalizacao() {
  // Armazena as coordenadas atuais do usuário.
  const [localizacao, setLocalizacao] = useState(null);

  // Indica se o navegador ainda está buscando a localização.
  const [carregando, setCarregando] = useState(false);

  // Armazena mensagens de erro relacionadas ao GPS.
  const [erro, setErro] = useState("");

  // Solicita a localização atual do dispositivo.
  // A função onSucesso permite executar uma ação quando as coordenadas forem recebidas.
  function obterLocalizacao(onSucesso) {
    // Verifica se o navegador oferece suporte à geolocalização.
    if (!navigator.geolocation) {
      setErro("Seu navegador não suporta geolocalização.");
      return;
    }

    // Inicia o carregamento e limpa erros anteriores.
    setCarregando(true);
    setErro("");

    // Solicita a posição atual do dispositivo.
    navigator.geolocation.getCurrentPosition(
      (posicao) => {
        // Separa latitude e longitude recebidas pelo GPS.
        const coordenadas = {
          latitude: posicao.coords.latitude,
          longitude: posicao.coords.longitude,
        };

        // Atualiza a localização armazenada no hook.
        setLocalizacao(coordenadas);

        // Finaliza o carregamento.
        setCarregando(false);

        // Executa a função de sucesso, caso ela tenha sido informada.
        if (onSucesso) {
          onSucesso(coordenadas);
        }
      },

      (erroGPS) => {
        // Finaliza o carregamento quando ocorre algum erro.
        setCarregando(false);

        // Identifica o motivo do erro e apresenta uma mensagem adequada.
        if (erroGPS.code === 1) {
          setErro("Permissão de localização negada.");
        } else if (erroGPS.code === 2) {
          setErro("Localização indisponível. Verifique o GPS.");
        } else if (erroGPS.code === 3) {
          setErro("Tempo esgotado ao buscar a localização.");
        } else {
          setErro("Não foi possível obter sua localização.");
        }
      },

      // Define as configurações da solicitação de localização.
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  }

  // Disponibiliza os estados e a função para os componentes que utilizarem o hook.
  return {
    localizacao,
    carregando,
    erro,
    obterLocalizacao,
  };
}

// Permite importar o hook em outros arquivos.
export default useGeolocalizacao;
