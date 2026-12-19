<div align="center">

<h1>Backlog de Jogos</h1>

<p>API para organizar o backlog de jogos: o que quero jogar, o que estou jogando e o que já zerei.<br/>
Projeto de estudo de back-end com Node.js e Express, construído passo a passo.</p>

<p>
  <img src="https://img.shields.io/badge/status-em%20desenvolvimento-yellow?style=for-the-badge" alt="Status" />
  <img src="https://img.shields.io/github/last-commit/gabrielfernandesdelara/backlog-jogos?style=for-the-badge&label=%C3%BAltimo%20commit" alt="Último commit" />
</p>

</div>

---

<details>
  <summary><strong>Sumário</strong></summary>

- [Sobre o projeto](#sobre-o-projeto)
- [Tecnologias](#tecnologias)
- [Como rodar localmente](#como-rodar-localmente)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Roadmap](#roadmap)
- [Autor](#autor)

</details>

## Sobre o projeto

Projeto que estou fazendo para estudar back-end com Node.js. É a minha primeira API: já trabalho com HTML, CSS e JavaScript no front-end e quis aprender como funciona o outro lado.

A ideia é uma API simples para guardar os jogos que quero jogar, que estou jogando e que já zerei, com plataforma e nota. Vou construindo aos poucos e o andamento fica no [Roadmap](#roadmap).

## Tecnologias

<p>
  <img src="https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite" />
</p>

| Tecnologia | Uso |
|---|---|
| Node.js | Ambiente que executa o JavaScript no servidor |
| Express 5 | Framework para o servidor HTTP e as rotas da API |
| SQLite (`node:sqlite`) | Banco de dados em arquivo, usando o módulo nativo do Node (sem instalar pacote) |
| bcryptjs | Gera o hash das senhas antes de salvar no banco |
| jsonwebtoken | Cria e confere os tokens JWT do login |

## Como rodar localmente

Pré-requisito: [Node.js](https://nodejs.org/) 22.13 ou superior (o projeto usa o módulo nativo `node:sqlite`).

```bash
# 1. Clone o repositório
git clone https://github.com/gabrielfernandesdelara/backlog-jogos.git

# 2. Entre na pasta
cd backlog-jogos

# 3. Instale as dependências
npm install

# 4. Crie o arquivo .env a partir do modelo (ajuste os valores se quiser)
cp .env.example .env

# 5. Rode em modo de desenvolvimento (reinicia sozinho ao salvar)
npm run dev
```
Na primeira vez que o servidor roda, o arquivo `backlog.db` é criado sozinho na raiz do projeto, com a tabela `games` vazia. Para ter jogos, cadastre pelo `POST /games` (tem exemplos no `requests.http`).

As rotas de `/games` precisam de login. Cadastre um usuário em `POST /auth/register`, faça login em `POST /auth/login` e envie o token recebido no cabeçalho `Authorization: Bearer <token>`. No `requests.http`, basta rodar o "Login" primeiro.

## Estrutura de pastas

```
backlog-jogos/
├── src/
│   ├── index.js        # Ponto de entrada da aplicação
│   ├── database.js     # Conexão com o SQLite e criação da tabela games e users
│   ├── middlewares/
│   │   ├── logger.js   # Middleware que mostra cada requisição no terminal
│   │   └── auth.js     # Middleware que confere o token JWT
│   └── routes/
│       ├── auth.js     # Rotas de cadastro e login
│       └── games.js    # Rotas do CRUD de jogos (precisam de token)
├── requests.http       # Requisições para testar a API (REST Client)            
├── package.json        # Dados do projeto, scripts e dependências
├── package-lock.json   # Versões exatas das dependências instaladas
├── README.md           # Documentação do projeto
├── .gitignore          # Arquivos fora do versionamento (node_modules, .env, banco .db)
└── .env.example        # Modelo das variáveis de ambiente (copiar para .env)
```

## Roadmap

- [x] Configuração inicial do projeto (npm, script `dev` com `--watch`, Git)
- [x] Servidor Express
- [x] Rotas para listar, ver, criar, editar e remover jogos
- [x] Validação dos dados com status HTTP corretos
- [x] Filtro da listagem por status
- [x] Middleware próprio de log das requisições
- [x] Variáveis de ambiente com `.env`
- [x] Persistência em banco SQLite
- [x] Cadastro e login com senha criptografada e JWT

## Autor

<p>
  Desenvolvido por <strong>Gabriel Fernandes de Lara</strong>
</p>

<p>
  <a href="https://www.linkedin.com/in/gabrielfernandesdelara/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://github.com/gabrielfernandesdelara"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
</p>
