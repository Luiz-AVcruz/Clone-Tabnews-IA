import { afterEach, expect, inject, test } from "vitest";
import { criarCliente } from "../../../infra/database";

const url = `${inject("url")}/api/v1/status`;
const clientes = [];

async function abrirConexao() {
  const cliente = criarCliente();
  clientes.push(cliente);
  await cliente.connect();
  return cliente;
}

afterEach(async () => {
  await Promise.all(clientes.splice(0).map((cliente) => cliente.end()));
});

test("GET /api/v1/status retorna a data e a hora atuais em ISO 8601", async () => {
  const antes = Date.now();
  const resposta = await fetch(url);
  const depois = Date.now();

  expect(resposta.status).toBe(200);

  const { updated_at } = await resposta.json();
  const horario = new Date(updated_at);

  expect(horario.toISOString()).toBe(updated_at);
  expect(horario.getTime()).toBeGreaterThanOrEqual(antes);
  expect(horario.getTime()).toBeLessThanOrEqual(depois);
});

test("GET /api/v1/status retorna a versão e as conexões do banco", async () => {
  const [cliente] = await Promise.all([
    abrirConexao(),
    abrirConexao(),
    abrirConexao(),
  ]);
  const { rows } = await cliente.query("SHOW max_connections");
  const maximo = Number(rows[0].max_connections);

  const resposta = await fetch(url);
  expect(resposta.status).toBe(200);

  const { database } = (await resposta.json()).dependencies;
  expect(database.version).toBe("19.0");
  expect(database.max_connections).toBe(maximo);

  // As três conexões do teste mais a que a própria rota abre para consultar o banco.
  expect(database.opened_connections).toBeGreaterThanOrEqual(4);
  expect(database.opened_connections).toBeLessThanOrEqual(maximo);
});

test("GET /api/v1/status responde à requisição", async () => {
  await fetch(url);
});
