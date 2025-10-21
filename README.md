# 🐦 API Tweteroo

Uma API RESTful simples desenvolvida em Node.js para simular funcionalidades básicas de cadastro de usuários e gerenciamento de posts. A aplicação utiliza Joi para validação de dados e o driver nativo do MongoDB para persistência.

## 🛠️ Tecnologias Utilizadas

* **Node.js:** Ambiente de execução JavaScript.
* **Express:** Framework web minimalista para Node.js, usado para gerenciar rotas.
* **MongoDB:** Banco de dados NoSQL utilizado para armazenar usuários e tweets.
* **MongoDB Driver:** Biblioteca nativa para conexão e operações no banco de dados.
* **Joi:** Biblioteca de validação de esquemas de dados.

## 🚀 Pré-requisitos

Certifique-se de ter os seguintes softwares instalados:

1. **Node.js** e **npm**.
2. **MongoDB:** Servidor MongoDB rodando (normalmente em mongodb://localhost:27017).

## ⚙️ Instalação e Configuração

1. Clone o repositório e navegue até o diretório do projeto.
2. Instale as dependencias do projeto:
```bash
npm install
```
3. Configure o Banco de Dados:
* Crie um arquivo .env no diretório do projeto conforme o .env.example:
```bash
DATABASE_URL="your-database-url"
PORT="your-preference"
```
4. Execute o servidor:
```bash
npm start
```
O servidor será iniciado na porta configurada.

## 🧭 Endpoints da API

Todos os endpoints utilizam http://localhost:${port} como URL base.

1. Cadastro de Usuário (/sign-up)

Método POST com corpo da requisição:
```bash
{
    "username": "usuário-exemplo",
    "avatar": "url-de-imagem"
}
```

Códigos de Resposta:
* **201 Created**: Sucesso no cadastro.
* **422 Unprocessable Entity**: Dados de entrada inválidos (validação Joi).

2. Postagem de Tweet (/tweets)

Método POST com corpo da requisição:
```bash
{
    "username": "usuário-exemplo",
    "tweet": "texto-do-tweet"
}
```

Códigos de Resposta:
* **201 Created**: Tweet postado com sucesso.
* **422 Unprocessable Entity**: Dados de entrada inválidos (validação Joi).
* **401 Unauthorized**: Usuário não cadastrado.

3. Visualizar Tweets (/tweets)

Método GET 
Resposta de Sucesso (200 OK):
```bash
[
    {
        "_id": "id-do-tweet",
        "username": "usuário-exemplo",
        "tweet": "texto-do-tweet",
        "avatar": "url-da-imagem"
    },
    //...
]
```

4. Edição de Tweet (/tweets/:id)

Método PUT com corpo da requisição:
```bash
{
    "username": "usuário-exemplo",
    "tweet": "novo-texto-do-tweet"
}
```

Códigos de Resposta:
* **204 No Content**: Tweet editado com sucesso.
* **404 Not Found**: Tweet com o ID fornecido não encontrado.

5. Exclusão de Tweet (/tweets/:id)

Método DELETE

Códigos de Resposta:
* **204 No Content**: Exclusão bem sucedida.
* **404 Not Found**: Tweet com o ID fornecido não encontrado.