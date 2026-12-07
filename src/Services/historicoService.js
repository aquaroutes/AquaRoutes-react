import historico from '../dados-demo/historico.json';

async function buscarHistorico(codigo) {
    const item = historico.find((h) => h.codigoAmostra === codigo.trim());
    return item || null;
};

export { buscarHistorico };