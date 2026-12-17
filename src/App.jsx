<<<<<<< HEAD
// App.jsx (provisório): por enquanto só mostra a tela de histórico.
// Quando a Pessoa 1 criar as rotas, use <ListaHistorico /> na rota /historico.
import ListaHistorico from './Pages/Historico/ListaHistorico.jsx';
=======
>>>>>>> origin/lavinia-mapa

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
<<<<<<< HEAD
  return <ListaHistorico />;
}

export default App;
=======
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




// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App
>>>>>>> origin/lavinia-mapa
