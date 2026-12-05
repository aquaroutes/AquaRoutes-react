import { useState } from "react";
import { guardarColeta } from "../../Offline/db";

function FormularioColeta() {
    const [observacao, setObservacao] = useState("");
    //useState para armazenar o valor do campo de observações e conseguir Para atualizar o valor guardado em observacao
    const [codigoAmostra, setCodigoAmostra] = useState("");
    const [pontoId, setPontoId] = useState("");
    const [tipoAgua, setTipoAgua] = useState("");
    const [cloroResidual, setCloroResidual] = useState("");
    const [ph, setPh] = useState("");
    const [turbidez, setTurbidez] = useState("");
    const [temperatura, setTemperatura] = useState("");

    const [dataHora, setDataHora] = useState(() => {
        //obtem a data e hora atual, ajustando para o fuso horário local e formatando para o padrão ISO 8601 (YYYY-MM-DDTHH:mm).
        const agora = new Date();
        const ajusteFuso = agora.getTimezoneOffset() * 60000;

        return new Date(agora - ajusteFuso).toISOString().slice(0, 16);
    });

    //função que será executada ao registrar.
    async function registrarColeta() {
        //reúne os dados preenchidos.
        const novaColeta = {
            idCelular: crypto.randomUUID(),
            //gera um identificador único para essa coleta no dispositivo.
            codigoAmostra: codigoAmostra,
            pontoId: pontoId,
            dataHora: dataHora,
            tipoAgua: tipoAgua,
            observacoes: observacao,
            resultados: {
                cloroResidual: cloroResidual,
                ph: ph,
                turbidez: turbidez,
                temperatura: temperatura,
            },
        };

        await guardarColeta(novaColeta);
        alert("Coleta salva com sucesso!");
    }

    return (
        <main>
            <textarea
                value={observacao}
                onChange={(evento) => setObservacao(evento.target.value)}
                placeholder="Digite uma observação..."
            />

            <label>Código da amostra:</label>
            <input
                type="text"
                value={codigoAmostra}
                onChange={(evento) => setCodigoAmostra(evento.target.value)}
                placeholder="Digite o código da amostra..."
            />

            <label>Ponto de coleta:</label>

            <select
                value={pontoId}
                onChange={(evento) => setPontoId(evento.target.value)}
            >
                <option value="">Selecione um ponto</option>
                <option value="1">Ponto 1</option>
                <option value="2">Ponto 2</option>
            </select>

            <label>Data e hora:</label>
            <input
                type="datetime-local"
                value={dataHora}
                onChange={(evento) => setDataHora(evento.target.value)}
            />

            <label>Tipo de água:</label>
            <select
                value={tipoAgua}
                onChange={(evento) => setTipoAgua(evento.target.value)}
            >
                <option value="">Selecione o tipo de água</option>
                <option value="potavel">Água potável</option>
                <option value="irrigacao">Água para irrigação</option>
            </select>

            <label>Cloro residual:</label>
            <input
                type="number"
                step="any"
                value={cloroResidual}
                onChange={(evento) => setCloroResidual(evento.target.value)}
                placeholder="Informe o cloro residual"
            />

            <label>pH:</label>
            <input
                type="number"
                step="any"
                min="0"
                max="14"
                value={ph}
                onChange={(evento) => setPh(evento.target.value)}
                placeholder="Informe o pH"
            />

            <label>Turbidez:</label>
            <input
                type="number"
                step="any"
                min="0"
                value={turbidez}
                onChange={(evento) => setTurbidez(evento.target.value)}
                placeholder="Informe a turbidez"
            />

            <label>Temperatura:</label>
            <input
                type="number"
                step="any"
                value={temperatura}
                onChange={(evento) => setTemperatura(evento.target.value)}
                placeholder="Informe a temperatura em °C"
            />

            <button type="button" onClick={registrarColeta}>
                Registrar coleta
            </button>

        </main>
    );
}

export default FormularioColeta;