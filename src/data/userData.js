let users = [
    {id : 1, nome : 'Gisele Barretos Sarmento', email : 'gisa@email.com' },
    {id : 2, nome : 'Raquel Garcia Mattos', email : 'quel@email.com'},
    {id : 3, nome : 'Eduarda Pamonha Santos', email : 'duda@email.com'},
    {id : 4, nome : 'Marilia Pericles', email : "mari@email.com"}
]

// Contador ID auto incremento (inicia em 5 pois já existem 4 registros)
let proximoId = 5;

// Função para gerar próximo ID
const geraProximoId = () => {
    return proximoId++;
};

module.exports = {
    users,
    geraProximoId
};
