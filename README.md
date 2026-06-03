# Banco do Aluno via GET

Projeto simples de front-end que usa a API Technoworks para realizar CRUD no "Banco do Aluno" usando apenas requisições GET.

## Funcionalidades

- Listar itens do aluno
- Criar novo item usando `GET /easy/post/{ra}`
- Buscar item por ID usando `GET /easy/get/{ra}/{id}`
- Substituir item usando `GET /easy/put/{ra}/{id}`
- Atualizar parcialmente com `GET /easy/patch/{ra}/{id}`
- Excluir item com `GET /easy/delete/{ra}/{id}`
- Limpar todo o banco do aluno com `GET /easy/delete/{ra}`

## Como usar

1. Abra a pasta do projeto em um servidor local. Exemplo usando VS Code Live Server ou `python -m http.server`.
2. Acesse `index.html` no navegador.
3. Informe o RA do aluno e use os formulários para reagir à API.

## Observações

- A API remota é hospedada em `https://technoworks.com.br`.
- Como o endpoint usado é a versão "via GET", não há envio de JSON no corpo, apenas query string.
- Campos preenchidos nos formulários são enviados como `nome`, `endereco` e `telefone`.
