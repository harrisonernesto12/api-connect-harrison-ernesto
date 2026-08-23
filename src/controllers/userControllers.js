//Impotar Dados do arquivo userData
const { users, geraProximoId } = require('../data/userData.js');

// 1. LISTAR TODOS (GET /usuarios)
const listarUsuarios = (req, res) => {
    return res.status(200).json(users);
}; 

// GET /usuarios/:id - Buscar usuário específico por ID na URL
const buscarUsuarioPorId = (req, res) => {
    // 1. Extrai o ID dos parâmetros da URL e converte para número inteiro
    const idDoUsuario = parseInt(req.params.id);

    // 2. Busca o usuário no array em memória
    const usuarioEncontrado = users.find(u => u.id === idDoUsuario);

    // 3. Tratamento explícito: se não encontrar, retorna 404 (Not Found)
    if (!usuarioEncontrado) {
        return res.status(404).json({ mensagem: 'Usuário não encontrado.' });
    }

    // 4. Se encontrou, retorna o usuário com status 200 (OK)
    return res.status(200).json(usuarioEncontrado);
};


// 3. CRIAR (POST /usuarios) - com validação e retorno padronizado em "data" / "error"
const criarUsuario = (req, res) => {
    const { nome, email } = req.body;

    if (!nome || !email) {
        return res.status(400).json({
            error: 'Os campos nome e e-mail são de preenchimento obrigatório.'
        });
    }

    const novoUsuario = {
        id: geraProximoId(),
        nome,
        email
    };

    users.push(novoUsuario);

    return res.status(201).json({
        data: novoUsuario
    });
};

// 4. ATUALIZAR (PUT /usuarios/:id)
const atualizarUsuario = (req, res) => {
    const idDoUsuario = parseInt(req.params.id);
    const { nome, email } = req.body;

    const indice = users.findIndex(u => u.id === idDoUsuario);

    if (indice === -1) {
        return res.status(404).json({ error: 'Usuário não encontrado.' });
    }

    users[indice] = {
        id: idDoUsuario,
        nome: nome || users[indice].nome,
        email: email || users[indice].email
    };

    return res.status(200).json({
        data: users[indice]
    });
};

// 5. DELETAR (DELETE /usuarios/:id)
const deletarUsuario = (req, res) => {
    const idDoUsuario = parseInt(req.params.id);

    const indice = users.findIndex(u => u.id === idDoUsuario);

    if (indice === -1) {
        return res.status(404).json({ error: 'Usuário não encontrado.' });
    }

    users.splice(indice, 1);
    return res.status(200).json({ mensagem: 'Usuário removido com sucesso.' });
};

//exportações
module.exports = {
    listarUsuarios,
    buscarUsuarioPorId,
    criarUsuario,
    atualizarUsuario,
    deletarUsuario
};

