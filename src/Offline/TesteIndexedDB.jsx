import { guardarColeta, lerColetasPendentes } from "./db";
import { useState } from "react";

export default function TesteIndexedDB() {
    const [pendentes, setPendentes] = useState([]);

    async function carregar() {
        const lista = await lerColetasPendentes();
        setPendentes(lista);
    }

    async function gravar() {
        await guardarColeta({
            idCelular: crypto.randomUUID(),
            //crypto.randomUUID() é uma função do próprio navegador que gera um id aleatório único, tipo "3f2a9c1e-...". É o nosso idCelular
            pontoId: 1,
            dataHora: new Date().toISOString(),
            //pega a data e hora de agora num formato de texto padrão.
            //status: quem põe é o GuardarColeta.
        });
        console.log("Coleta gravada com sucesso!");
    }

    return (
        <div>
            <button onClick={gravar}>Gravar coleta de teste</button>
            <button onClick={carregar}>Ler pendentes</button>

            <p>Total de pendentes: {pendentes.length}</p>

            <ul>
                {pendentes.map((c) => (
                    <li key={c.idCelular}>
                        {c.pontoId} | {c.status} | {c.dataHora}
                    </li>
                ))}
            </ul>
        </div>
    );
}