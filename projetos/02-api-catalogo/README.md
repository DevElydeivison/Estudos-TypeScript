# API de catálogo — intermediário

Servidor HTTP sem dependências externas de runtime, demonstrando DTOs, validação de entrada, endpoints REST e tratamento de erros.

## Executar
`npm run build:projects && node projetos/02-api-catalogo/dist/index.js`

Endpoints: `GET /produtos`, `POST /produtos` com JSON `{ "nome": "Mouse", "preco": 80 }`.

## Desafios
Adicionar paginação, autenticação, persistência PostgreSQL, testes de integração e rate limiting.
