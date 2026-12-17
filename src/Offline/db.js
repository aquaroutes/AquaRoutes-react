import { openDB } from "idb";

//É um objeto que representa uma operação que pode demorar para terminar.
let dbPromise;

//obter o banco de dados
//Ela abre o banco aquaroutes e disponibiliza o armazenamento chamado coletas.
function getDb() {
    //Estamos solicitando a abertura de um banco de dados chamado aquaroutes
    //verifica se dbPromise está vazia (null ou undefined).
    dbPromise ??= openDB("aquaroutes", 1, {
        //Se estiver vazia, abre o banco e guarda a Promise na variável. Se já tiver uma Promise, não abre novamente.
        upgrade(db) {
        //precisa ser criado ou atualizado para uma nova versão.
            db.createObjectStore("coletas", { keyPath: "idCelular" });
            //Essa linha cria uma estrutura de armazenamento dentro do banco de dados
        }
    });
    return dbPromise;
}

//salvar uma coleta no banco de dados local
export async function guardarColeta(coleta) {
    //variável que vai guardar a conexão com o banco
    const db = await getDb();
    //A função put é usada para inserir ou atualizar um registro no armazenamento de objetos. Ela recebe dois argumentos: o nome do armazenamento e o objeto a ser armazenado.
    await db.put('coletas', {...coleta, status: 'pendente'});
    //...coleta: copia todas as informações recebidas no parâmetro coleta.
}

//a função que lê as pendentes
export async function lerColetasPendentes() {
    const db = await getDb();
    //await db.getAll("coletas"): traz todos os registros da store coletas, num array.
    const todas = await db.getAll('coletas');
    //filtra as coletas que estão com status pendente
    return todas.filter(coleta => coleta.status === 'pendente');
}



