import { useState, useEffect } from 'react';
import { lerColetasPendentes } from '../../Offline/db';
//busca no IndexedDB as coletas com status "pendente" e retorna uma lista de objetos representando essas coletas.
//useEffect: executa uma ação quando a página é carregada.

function ColetasPendentes() {

    const [coletas, setColetas] = useState([]);
    //guarda as coletas encontradas.

    useEffect(() => {
        async function carregarColetas() {
            //função responsável por buscar os dados.
            const dados = await lerColetasPendentes();
            //espera o IndexedDB devolver as coletas pendentes.
            setColetas(dados);
        }

        carregarColetas();
    }, []);

    return (
        <main>
            <div>
                <h1>Coletas Pendentes</h1>
                <p>Esta é a página de coletas pendentes.</p>
            </div>
            {/* verifica se a lista está vazia. */}
            {/* ?: se estiver vazia, mostra a mensagem, caso contrário, mostra as coletas */}
            {coletas.length === 0 ? (
                <p>Nenhuma coleta pendente.</p>
            ) : (
                coletas.map((coleta) => (
                    // percorre a lista e cria um bloco para cada coleta.
                    <div key={coleta.idCelular}>
                        {/* identifica cada item de forma única para o React. */}
                        <h3>{coleta.codigoAmostra}</h3>

                        <p>Ponto de coleta: {coleta.pontoId}</p>
                        <p>Data e hora: {coleta.dataHora}</p>
                        <p>Tipo de água: {coleta.tipoAgua}</p>
                        <p>Cloro residual: {coleta.resultados?.cloroResidual}</p>
                        <p>pH: {coleta.resultados?.ph}</p>
                        <p>Turbidez: {coleta.resultados?.turbidez}</p>
                        <p>Temperatura: {coleta.resultados?.temperatura} °C</p>
                        <p>Observações: {coleta.observacoes}</p>

                        <p>Status: {coleta.status}</p>
                    </div>
                ))
            )}
        </main>
    );
}

export default ColetasPendentes;