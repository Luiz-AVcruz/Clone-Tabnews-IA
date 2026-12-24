# Clone-Tabnews-IA

Página de construção com Next.js 16.2.12, React e App Router. A rota inicial consulta o total de publicações na API pública do TabNews a cada requisição.

Requer Node.js 20.9 ou superior.

```sh
npm install
npm run dev
```

Abra http://localhost:3000. Para usar outra porta: `npm run dev -- --port 8000`.

Para produção: `npm run build` e depois `npm start`.

Para verificar o código com ESLint, execute `npm run lint`.

Execute `npm run format` para formatar os arquivos ou `npm run format:check` para conferir a formatação.
