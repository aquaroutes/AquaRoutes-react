import { useState } from "react";
import FormularioColeta from "./Pages/Coletas/FormularioColeta";
import ColetasPendentes from "./Pages/Coletas/ColetasPendentes";

export default function App() {
  const [pagina, setPagina] = useState("formulario");

// App.jsx (provisório): por enquanto só mostra a tela de histórico.
// Quando a Pessoa 1 criar as rotas, use <ListaHistorico /> na rota /historico.
// import ListaHistorico from './Pages/Historico/ListaHistorico.jsx';


import { useState } from "react";

import MapaPontos from "./Pages/Mapa/MapaPontos";
import CadastroPonto from "./Pages/Mapa/CadastroPonto";

// Define os valores iniciais dos campos do formulário de cadastro.
const formularioInicial = {
  nome: "",
  tipoReservatorio: "",
  tipoAgua: "",
  latitude: "",
  longitude: "",
  referencia: "",
  status: "pendente",
};

// Componente principal da aplicação.
// Controla qual tela será exibida e compartilha os dados entre os componentes.
function App() {

  // Guarda a tela atualmente exibida.
  // A aplicação começa mostrando o mapa.
  const [telaAtual, setTelaAtual] = useState("mapa");

  // Armazena as coordenadas selecionadas pelo usuário no mapa.
  const [coordenadasSelecionadas, setCoordenadasSelecionadas] =
    useState(null);

  // Controla se o mapa está no modo de seleção de coordenadas.
  const [modoSelecao, setModoSelecao] = useState(false);

  // Guarda os dados do formulário mesmo quando o usuário troca de tela.
  const [formulario, setFormulario] = useState(formularioInicial);

  // Ativa o modo de seleção e abre a tela do mapa.
  function escolherNoMapa() {
    setModoSelecao(true);
    setTelaAtual("mapa");
  }

  // Recebe as coordenadas escolhidas pelo usuário ao clicar no mapa.
  function selecionarCoordenadas(coordenadas) {
    // Armazena as coordenadas selecionadas.
    setCoordenadasSelecionadas(coordenadas);

    // Preenche os campos de latitude e longitude do formulário.
    setFormulario((anterior) => ({
      ...anterior,
      latitude: String(coordenadas.latitude),
      longitude: String(coordenadas.longitude),
    }));

    // Desativa o modo de seleção.
    setModoSelecao(false);

    // Retorna para a tela de cadastro.
    setTelaAtual("cadastro");
  }

  // Limpa as coordenadas anteriores depois que um ponto é cadastrado.
  function concluirCadastro() {
    setCoordenadasSelecionadas(null);
  }

  return (
    <main>
      <nav>
        <button onClick={() => setPagina("formulario")}>
          Nova coleta
    <main>
      {/* Menu responsável pela navegação entre as telas. */}
      <nav>
        {/* Exibe o mapa e desativa o modo de seleção. */}
        <button
          onClick={() => {
            setModoSelecao(false);
            setTelaAtual("mapa");
          }}
        >
          Ver mapa
        </button>

        <button onClick={() => setPagina("pendentes")}>
          Coletas pendentes
        </button>
      </nav>

      {pagina === "formulario" ? (
        <FormularioColeta />
      ) : (
        <ColetasPendentes />
      )}
    </main>
  );
}

        {/* Abre o formulário para cadastrar um novo ponto. */}
        <button
          onClick={() => {
            setModoSelecao(false);
            setTelaAtual("cadastro");
          }}
        >
          Cadastrar ponto
        </button>
      </nav>

      {/* Verifica qual tela deve ser exibida. */}
      {telaAtual === "mapa" ? (
        // Exibe o mapa e envia as propriedades necessárias para selecionar coordenadas.
        <MapaPontos
          modoSelecao={modoSelecao}
          onSelecionarCoordenadas={selecionarCoordenadas}
        />
      ) : (
        // Exibe o formulário e compartilha seus dados com o componente principal.
        <CadastroPonto
          formulario={formulario}
          setFormulario={setFormulario}
          coordenadasSelecionadas={coordenadasSelecionadas}
          onEscolherNoMapa={escolherNoMapa}
          onCadastroConcluido={concluirCadastro}
        />
      )}
    </main>
  );

}
// Exporta o componente principal para iniciar a aplicação.
export default App;

