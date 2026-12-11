
// Este arquivo é responsável pelo cadastro de novos pontos de coleta.
//
// Nele são implementadas as seguintes funcionalidades:
// - Exibição do formulário de cadastro.
// - Preenchimento dos dados do novo ponto.
// - Seleção do tipo de água e do tipo de reservatório.
// - Informações sobre localização e referência.
// - Validação dos campos obrigatórios.
// - Envio dos dados para o serviço pontoService.js.
// - Exibição de mensagens de sucesso ou erro.

// Importa o useState do React para controlar os dados do formulário.
import { useState } from "react";

// Importa a função responsável por cadastrar novos pontos de coleta.
import { cadastrarPonto } from "../../Services/pontoService";

// Cria o componente responsável pelo formulário de cadastro.
export default function CadastroPonto() {
  // Armazena os valores preenchidos pelo usuário.
  // Cada propriedade representa um campo do formulário.
  const [formulario, setFormulario] = useState({
    nome: "",
    tipoReservatorio: "",
    tipoAgua: "",
    latitude: "",
    longitude: "",
    referencia: "",
    status: "pendente",
  });

  // Armazena mensagens que serão exibidas após uma tentativa de cadastro.
  // Começa vazio porque ainda não ocorreu nenhuma operação.
  const [mensagem, setMensagem] = useState("");

  // Esta função atualiza os dados do formulário sempre que
  // o usuário modifica algum campo.
  function atualizarCampo(evento) {
    // Identifica o campo alterado e o valor digitado.
    const { name, value } = evento.target;

    // Atualiza somente o campo modificado, mantendo os demais valores.
    setFormulario((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  // Esta função é executada quando o usuário envia o formulário.
  function salvarPonto(evento) {
    // Impede que o envio do formulário recarregue a página.
    evento.preventDefault();

    // Verifica se os campos obrigatórios foram preenchidos.
    if (
      !formulario.nome.trim() ||
      !formulario.tipoAgua ||
      !formulario.latitude ||
      !formulario.longitude
    ) {
      // Exibe uma mensagem caso algum campo obrigatório esteja vazio.
      setMensagem("Preencha todos os campos obrigatórios.");
      return;
    }

    // Converte os valores das coordenadas de texto para números.
    const latitude = Number(formulario.latitude);
    const longitude = Number(formulario.longitude);

    // Verifica se a latitude é um número válido
    // e está dentro do intervalo permitido, entre -90 e 90.
    if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
      setMensagem("Informe uma latitude válida.");
      return;
    }

    // Verifica se a longitude é um número válido
    // e está dentro do intervalo permitido, entre -180 e 180.
    if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
      setMensagem("Informe uma longitude válida.");
      return;
    }

    // Tenta realizar o cadastro do novo ponto.
    try {
      // Envia os dados preenchidos para a função cadastrarPonto().
      // As coordenadas são enviadas como números.
      // Se o tipo de reservatório não for informado, será armazenado como null.
      cadastrarPonto({
        ...formulario,
        latitude,
        longitude,
        tipoReservatorio: formulario.tipoReservatorio.trim() || null,
        referencia: formulario.referencia.trim(),
      });

      // Informa que o cadastro foi realizado com sucesso.
      setMensagem("Ponto cadastrado com sucesso!");

      // Limpa os campos do formulário após o cadastro.
      // O status volta ao valor inicial: pendente.
      setFormulario({
        nome: "",
        tipoReservatorio: "",
        tipoAgua: "",
        latitude: "",
        longitude: "",
        referencia: "",
        status: "pendente",
      });
    } catch (erro) {
      // Registra o erro no console para facilitar a identificação do problema.
      console.error("Erro ao cadastrar ponto:", erro);

      // Informa ao usuário que não foi possível salvar o ponto.
      setMensagem("Não foi possível cadastrar o ponto.");
    }
  }

  // Define os elementos que serão exibidos na tela de cadastro.
  return (
    <section>
      {/* Título que identifica a finalidade da página. */}
      <h2>Cadastrar ponto de coleta</h2>

      {/* Formulário que recebe as informações do novo ponto. */}
      <form onSubmit={salvarPonto}>
        {/* Campo utilizado para informar o nome do ponto de coleta. */}
        <label htmlFor="nome">Nome do ponto *</label>
        <input
          id="nome"
          name="nome"
          type="text"
          value={formulario.nome}
          onChange={atualizarCampo}
          required
        />

        {/* Campo utilizado para selecionar o tipo de água do ponto. */}
        <label htmlFor="tipoAgua">Tipo de água *</label>
        <select
          id="tipoAgua"
          name="tipoAgua"
          value={formulario.tipoAgua}
          onChange={atualizarCampo}
          required
        >
          {/* Opção inicial para orientar o preenchimento. */}
          <option value="">Selecione</option>

          {/* Tipos de água utilizados no projeto. */}
          <option value="tratada">Tratada</option>
          <option value="bruta">Bruta</option>
          <option value="poco">Poço</option>
        </select>

        {/* Campo para informar o tipo de reservatório ou local. */}
        <label htmlFor="tipoReservatorio">Tipo de reservatório</label>
        <input
          id="tipoReservatorio"
          name="tipoReservatorio"
          type="text"
          value={formulario.tipoReservatorio}
          onChange={atualizarCampo}
          placeholder="Ex.: Escola, Rio ou Açude"
        />

        {/* Campo para informar a latitude geográfica do ponto. */}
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

        {/* Campo para informar a longitude geográfica do ponto. */}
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

        {/* Campo para descrever uma referência que facilite encontrar o ponto. */}
        <label htmlFor="referencia">Referência</label>
        <textarea
          id="referencia"
          name="referencia"
          value={formulario.referencia}
          onChange={atualizarCampo}
          placeholder="Descreva como encontrar o ponto."
        />

        {/* Campo para definir o status inicial do ponto de coleta. */}
        <label htmlFor="status">Status</label>
        <select
          id="status"
          name="status"
          value={formulario.status}
          onChange={atualizarCampo}
        >
          {/* Opções de status utilizadas no projeto. */}
          <option value="pendente">Pendente</option>
          <option value="atrasado">Atrasado</option>
          <option value="visitado_hoje">Visitado hoje</option>
        </select>

        {/* Botão responsável por enviar os dados para o cadastro. */}
        <button type="submit">Cadastrar ponto</button>
      </form>

      {/* Exibe uma mensagem informando o resultado da tentativa de cadastro. */}
      {mensagem && <p>{mensagem}</p>}
    </section>
  );
}
