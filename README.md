# API Connect 

## Objetivo da API
Esta API RESTful foi desenvolvida como um Produto Mínimo Viável (MVP) para um sistema de gestão de usuários. O projeto faz parte do curso Técnico em Desenvolvimento de Sistemas do Senac-RS e demonstra operações CRUD (Create, Read, Update, Delete) com armazenamento de dados em memória, respeitando as boas práticas e a semântica do protocolo HTTP.

## Tecnologias Utilizadas
- Node.js
- Express
- Thunder Client (para testes locais)

## Como Executar o Projeto Localmente

1. Clone este repositório em sua máquina:
git clone https://github.com/harrisonernesto12/api-connect-harrison-ernesto.git

2. Entre na pasta do projeto:
cd api-connect-harrison-ernesto

3. Instale as dependências:
npm install

4. Inicie o servidor:
npm start

O servidor estará rodando no endereço http://localhost:3001

## Lista de Endpoints (Rotas)

| Método | Rota | Descrição | Status de Retorno |
| --- | --- | --- | --- |
| GET | /usuarios | Lista todos os usuários cadastrados | 200 OK |
| GET | /usuarios/:id | Busca um usuário específico pelo ID | 200 OK ou 404 Not Found |
| POST | /usuarios | Cadastra um novo usuário | 201 Created ou 400 Bad Request |
| PUT | /usuarios/:id | Atualiza um usuário existente | 200 OK ou 404 Not Found |
| DELETE | /usuarios/:id | Deleta um usuário do sistema | 200 OK ou 404 Not Found |

## Autor
Harrison Ernesto