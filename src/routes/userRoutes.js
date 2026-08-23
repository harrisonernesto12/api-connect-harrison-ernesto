const express = require('express');
const router = express.Router();

// Importa as funções do nosso controlador
const { 
    listarUsuarios, 
    buscarUsuarioPorId, 
    criarUsuario 
} = require('../controllers/userControllers');

// 1. Rota para listar todos os usuários (GET)
router.get('/usuarios', listarUsuarios);

// 2. Rota para buscar um usuário específico por ID (GET)
router.get('/usuarios/:id', buscarUsuarioPorId);

// 3. Rota para cadastrar um novo usuário (POST)
router.post('/usuarios', criarUsuario);

// Exporta o roteador para ser usado no server.js
module.exports = router;