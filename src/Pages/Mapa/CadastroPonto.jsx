
 // Este arquivo é responsável pelo cadastro de novos pontos de coleta.
 //
 // Nele são implementadas as seguintes funcionalidades:
 // - Exibição do formulário de cadastro.
 // - Preenchimento dos dados do novo ponto.
 // - Seleção do tipo de água e do tipo de reservatório.
 // - Obtenção das coordenadas por GPS.
 // - Seleção das coordenadas diretamente no mapa.
 // - Validação dos campos obrigatórios.
 // - Envio dos dados para o serviço pontoService.js.
 // - Exibição de mensagens de sucesso ou erro.


import { useState } from "react";

import { cadastrarPonto } from "../../Services/pontoService";
import useGeolocalizacao from "./useGeolocalizacao";

// Componente responsável pelo formulário de cadastro de novos pontos.
// Recebe os dados e as funções necessárias para controlar o cadastro.
function CadastroPonto({
  formulario,
  setFormulario,
  onEscolherNoMapa,
  onCadastroConcluido,
}) {
  // Armazena mensagens de sucesso ou de validação do formulário.
  const [mensagem, setMensagem] = useState("");

  // Importa os estados e a função responsável pelo GPS.
  const { carregando, erro, obterLocalizacao } = useGeolocalizacao();

  // Atualiza o estado do formulário conforme o usuário preenche os campos.
  function atualizarCampo(evento) {
    const { name, value } = evento.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  // Busca a localização atual do usuário e preenche as coordenadas.
  function preencherComGPS() {
    // Limpa mensagens anteriores.
    setMensagem("");

    // Solicita a localização e atualiza o formulário quando o GPS responder.
    obterLocalizacao((coordenadas) => {
      setFormulario((anterior) => ({
        ...anterior,
        latitude: String(coordenadas.latitude),
        longitude: String(coordenadas.longitude),
      }));

      // Informa que as coordenadas foram obtidas.
      setMensagem("Coordenadas obtidas pelo GPS!");
    });
  }

  // Valida os dados e realiza o cadastro do novo ponto.
  function salvarPonto(evento) {
    // Impede que o envio do formulário recarregue a página.
    evento.preventDefault();

    // Limpa mensagens anteriores.
    setMensagem("");

    // Obtém os campos obrigatórios do formulário.
    const {
      nome,
      tipoAgua,
      latitude,
      longitude,
    } = formulario;

    // Verifica se os campos obrigatórios foram preenchidos.
    if (
      !nome.trim() ||
      !tipoAgua ||
      !latitude.trim() ||
      !longitude.trim()
    ) {
      setMensagem("Preencha todos os campos obrigatórios.");
      return;
    }

    // Converte as coordenadas de texto para números.
    const latitudeNumerica = Number(latitude);
    const longitudeNumerica = Number(longitude);

    // Verifica se a latitude está dentro dos limites geográficos válidos.
    if (
      !Number.isFinite(latitudeNumerica) ||
      latitudeNumerica < -90 ||
      latitudeNumerica > 90
    ) {
      setMensagem("Informe uma latitude válida.");
      return;
    }

    // Verifica se a longitude está dentro dos limites geográficos válidos.
    if (
      !Number.isFinite(longitudeNumerica) ||
      longitudeNumerica < -180 ||
      longitudeNumerica > 180
    ) {
      setMensagem("Informe uma longitude válida.");
      return;
    }

    try {
      // Envia os dados validados para a função responsável pelo cadastro.
      cadastrarPonto({
        ...formulario,
        latitude: latitudeNumerica,
        longitude: longitudeNumerica,

        // Salva os campos opcionais sem espaços desnecessários.
        tipoReservatorio: formulario.tipoReservatorio.trim() || null,
        referencia: formulario.referencia.trim(),
      });

      // Informa que o cadastro foi realizado.
      setMensagem("Ponto cadastrado com sucesso!");

      // Limpa os campos para permitir um novo cadastro.
      setFormulario({
        nome: "",
        tipoReservatorio: "",
        tipoAgua: "",
        latitude: "",
        longitude: "",
        referencia: "",
        status: "pendente",
      });

      // Solicita ao componente principal que limpe as coordenadas anteriores.
      if (onCadastroConcluido) {
        onCadastroConcluido();
      }
    } catch (erroCadastro) {
      // Registra o erro no console para facilitar a identificação do problema.
      console.error("Erro ao cadastrar ponto:", erroCadastro);

      // Exibe uma mensagem de erro para o usuário.
      setMensagem("Não foi possível cadastrar o ponto.");
    }
  }

  return (
    <section>
      {/* Título da tela de cadastro. */}
      <h2>Cadastrar ponto de água</h2>

      {/* Formulário responsável por receber os dados do novo ponto. */}
      <form onSubmit={salvarPonto}>
        {/* Campo para informar o nome do ponto. */}
        <label htmlFor="nome">Nome do ponto *</label>
        <input
          id="nome"
          name="nome"
          type="text"
          value={formulario.nome}
          onChange={atualizarCampo}
          required
        />

        {/* Campo opcional para informar o tipo de reservatório. */}
        <label htmlFor="tipoReservatorio">Tipo de reservatório</label>
        <input
          id="tipoReservatorio"
          name="tipoReservatorio"
          type="text"
          value={formulario.tipoReservatorio}
          onChange={atualizarCampo}
        />

        {/* Campo obrigatório para informar o tipo de água. */}
        <label htmlFor="tipoAgua">Tipo de água *</label>
        <input
          id="tipoAgua"
          name="tipoAgua"
          type="text"
          value={formulario.tipoAgua}
          onChange={atualizarCampo}
          required
        />

        {/* Campo para informar a latitude do ponto. */}
        <label htmlFor="latitude">Latitude *</label>
        <input
          id="latitude"
          name="latitude"
          type="number"
          step="any"
          value={formulario.latitude}
          onChange={atualizarCampo}
          required
        />

        {/* Campo para informar a longitude do ponto. */}
        <label htmlFor="longitude">Longitude *</label>
        <input
          id="longitude"
          name="longitude"
          type="number"
          step="any"
          value={formulario.longitude}
          onChange={atualizarCampo}
          required
        />

        {/* Botões para obter as coordenadas automaticamente ou pelo mapa. */}
        <div>
          {/* Solicita a localização atual pelo GPS. */}
          <button
            type="button"
            onClick={preencherComGPS}
            disabled={carregando}
          >
            {carregando
              ? "Buscando localização..."
              : "Usar minha localização"}
          </button>

          {/* Abre o mapa para que o usuário escolha o local com um clique. */}
          <button
            type="button"
            onClick={onEscolherNoMapa}
          >
            Escolher no mapa
          </button>
        </div>

        {/* Apresenta mensagens de erro relacionadas à localização. */}
        {erro && <p>{erro}</p>}

        {/* Campo opcional para descrever um ponto de referência. */}
        <label htmlFor="referencia">Ponto de referência</label>
        <textarea
          id="referencia"
          name="referencia"
          value={formulario.referencia}
          onChange={atualizarCampo}
        />

        {/* Permite definir a situação atual do ponto cadastrado. */}
        <label htmlFor="status">Status</label>
        <select
          id="status"
          name="status"
          value={formulario.status}
          onChange={atualizarCampo}
        >
          <option value="pendente">Pendente</option>
          <option value="visitado_hoje">Visitado hoje</option>
          <option value="atrasado">Atrasado</option>
        </select>

        {/* Envia os dados para a função de cadastro. */}
        <button type="submit">Cadastrar ponto</button>
      </form>

      {/* Exibe mensagens de sucesso ou validação. */}
      {mensagem && <p>{mensagem}</p>}
    </section>
  );
}

// Exporta o componente para utilização no App.jsx.
export default CadastroPonto;
