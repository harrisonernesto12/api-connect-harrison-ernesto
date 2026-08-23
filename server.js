// 1. Importa o Express
const express = require('express');
const userRoutes = require('./src/routes/userRoutes');

// 2. Instancia a aplicação
const app = express();

// 3. Define a porta
const PORT = 3001;

// 4. Middleware para interpretar JSON no corpo das requisições
app.use(express.json());

app.use(userRoutes)

// Rota inicial de teste
app.get('/', (req, res) => {
  return res.status(200).json({
    sucesso: true,
    mensagem: 'API Connect rodando com sucesso!'
  });
});

// 5. Coloca o servidor em modo de escuta
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando com sucesso em http://localhost:${PORT}`)});