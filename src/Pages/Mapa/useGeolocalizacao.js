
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

// Este hook personalizado é responsável por controlar a localização
// geográfica do usuário utilizando a API disponibilizada pelo navegador.
export default function useGeolocalizacao() {
  // Guarda a latitude e a longitude do usuário.
  // O valor inicial é null porque ainda não temos as coordenadas.
  const [localizacao, setLocalizacao] = useState(null);

  // Controla se o navegador está buscando a localização.
  // false significa que nenhuma busca está acontecendo.
  const [carregando, setCarregando] = useState(false);

  // Guarda uma mensagem caso aconteça algum problema.
  // O valor inicial é null porque ainda não existe erro.
  const [erro, setErro] = useState(null);

  // Função responsável por solicitar a localização atual do usuário.
  function obterLocalizacao() {
    // Verifica se o navegador oferece suporte à Geolocalização.
    if (!navigator.geolocation) {
      setErro("Seu navegador não oferece suporte à localização.");
      return;
    }

    // Informa que a busca pela localização começou.
    setCarregando(true);

    // Remove uma possível mensagem de erro de uma tentativa anterior.
    setErro(null);

    // Solicita ao navegador as coordenadas atuais do dispositivo.
    navigator.geolocation.getCurrentPosition(
      // Esta função é executada quando a localização é obtida.
      (posicao) => {
        // Salva a latitude e a longitude retornadas pelo navegador.
        setLocalizacao({
          latitude: posicao.coords.latitude,
          longitude: posicao.coords.longitude,
        });

        // Finaliza o carregamento porque a localização foi obtida.
        setCarregando(false);
      },

      // Esta função é executada quando ocorre algum problema na localização.
      (erroGPS) => {
        // Finaliza o carregamento porque a tentativa terminou.
        setCarregando(false);

        // Verifica o código do erro retornado pelo navegador.
        if (erroGPS.code === 1) {
          // Erro 1: o usuário não autorizou o acesso à localização.
          setErro("Permissão de localização negada.");
        } else if (erroGPS.code === 2) {
          // Erro 2: o dispositivo não conseguiu determinar a localização.
          // Pode acontecer quando o GPS está desligado ou sem sinal.
          setErro(
            "Localização indisponível. Verifique se o GPS do dispositivo está ativado.",
          );
        } else if (erroGPS.code === 3) {
          // Erro 3: o navegador demorou demais para obter a localização.
          setErro("O tempo para obter sua localização terminou.");
        } else {
          // Trata qualquer outro erro que não tenha sido identificado.
          setErro("Ocorreu um erro ao buscar sua localização.");
        }
      },

      // Configura como o navegador deve realizar a busca da localização.
      {
        // Solicita a maior precisão possível, quando disponível.
        enableHighAccuracy: true,

        // Define o tempo máximo de espera em 10 segundos.
        timeout: 10000,

        // Não permite utilizar uma localização antiga armazenada.
        maximumAge: 0,
      },
    );
  }

  // Retorna os estados e a função para que outros componentes
  // possam utilizar essas informações, como o componente do mapa.
  return {
    localizacao,
    carregando,
    erro,
    obterLocalizacao,
  };
}
