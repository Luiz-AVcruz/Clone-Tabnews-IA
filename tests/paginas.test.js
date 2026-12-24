import { expect, inject, test } from "vitest";

const url = inject("url");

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
