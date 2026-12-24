# Clone-Tabnews-IA

Página de construção com Next.js 16.2.12, React e App Router. A rota inicial consulta o total de publicações na API pública do TabNews a cada requisição.

Requer Node.js 20.9 ou superior.

```sh
npm install
npm run dev
```

Abra http://localhost:3000. Para usar outra porta: `npm run dev -- --port 8000`.

## Banco de dados local

O PostgreSQL 19.0 roda no Docker e fica acessível apenas em `localhost:5432`. As credenciais, exclusivas do ambiente local, ficam em `.env.development`, que é versionado.

```sh
docker compose up -d --wait
docker compose down
```

O `down` preserva os dados. Usuário, senha e nome do banco só são aplicados na criação do volume; para recriá-lo com outros valores, apagando os dados, use `docker compose down -v`.

## API

`GET /api/v1/status` retorna a data e a hora atuais (UTC) e a situação do banco:

```json
{
  "updated_at": "2026-12-24T23:00:00.000Z",
  "dependencies": {
    "database": {
      "version": "19.0",
      "max_connections": 100,
      "opened_connections": 1
    }
  }
}
```

## Produção e verificações

Para produção: `npm run build` e depois `npm start`.

O `npm start` não lê o `.env.development`. Defina as variáveis `POSTGRES_*` no ambiente para que as rotas que usam o banco funcionem.

Execute `npm test` para subir o banco no Docker, gerar o build de produção e rodar os testes E2E com o Vitest. Eles acessam o servidor e o banco de verdade. Os testes requerem Docker e Node.js 22 (a partir da 22.12), 24 ou 26 em diante.

Para verificar o código com ESLint, execute `npm run lint`.

Execute `npm run format` para formatar os arquivos ou `npm run format:check` para conferir a formatação.
