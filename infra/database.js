import { Client } from "pg";

export function criarCliente() {
  return new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    connectionTimeoutMillis: 5000,
  });
}

export async function consultar(texto, valores) {
  const cliente = criarCliente();

  try {
    await cliente.connect();
    return await cliente.query(texto, valores);
  } finally {
    await cliente.end();
  }
}
