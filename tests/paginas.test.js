import { spawn } from "node:child_process";
import { once } from "node:events";
import { afterAll, beforeAll, expect, test } from "vitest";

let servidor;
let url;

beforeAll(async () => {
  // A porta 0 faz o sistema escolher uma porta livre.
  servidor = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "--port", "0"],
    { env: { ...process.env, NODE_ENV: "production" } },
  );

  url = await new Promise((resolve, reject) => {
    let saida = "";

    function lerSaida(dados) {
      saida += dados;
      const endereco = saida.match(/http:\/\/localhost:\d+/);
      if (endereco && saida.includes("Ready")) resolve(endereco[0]);
    }

    servidor.stdout.on("data", lerSaida);
    servidor.stderr.on("data", lerSaida);
    servidor.on("error", reject);
    servidor.on("exit", (codigo) => {
      reject(new Error(`next start encerrou com código ${codigo}:\n${saida}`));
    });
  });
}, 30_000);

afterAll(async () => {
  if (servidor?.exitCode !== null) return;
  servidor.kill();
  await once(servidor, "exit");
});

// O limite cobre os 5 segundos que a página espera pela API do TabNews.
test('a home retorna 200 e mostra "Em Construção"', async () => {
  const resposta = await fetch(url);

  expect(resposta.status).toBe(200);
  expect(await resposta.text()).toMatch(/<h1[^>]*>Em Construção<\/h1>/);
}, 15_000);

test("um endereço que não existe retorna 404", async () => {
  const resposta = await fetch(`${url}/endereco-que-nao-existe`);

  expect(resposta.status).toBe(404);
});
