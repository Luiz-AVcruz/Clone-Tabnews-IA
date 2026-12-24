import { spawn } from "node:child_process";
import { once } from "node:events";

// Sobe um único servidor para todos os arquivos de teste, que leem o endereço com inject("url").
export default async function iniciarServidor(projeto) {
  // A porta 0 faz o sistema escolher uma porta livre.
  const servidor = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "--port", "0"],
    { env: { ...process.env, NODE_ENV: "production" } },
  );

  async function encerrar() {
    if (servidor.exitCode !== null || servidor.signalCode !== null) return;
    servidor.kill();
    await once(servidor, "exit");
  }

  try {
    projeto.provide("url", await esperarEndereco(servidor));
  } catch (erro) {
    await encerrar();
    throw erro;
  }

  return encerrar;
}

function esperarEndereco(servidor) {
  return new Promise((resolve, reject) => {
    let saida = "";

    const limite = setTimeout(() => {
      reject(new Error(`next start não respondeu em 30 segundos:\n${saida}`));
    }, 30_000);

    function lerSaida(dados) {
      saida += dados;
      const endereco = saida.match(/http:\/\/localhost:\d+/);
      if (endereco && saida.includes("Ready")) {
        clearTimeout(limite);
        resolve(endereco[0]);
      }
    }

    servidor.stdout.on("data", lerSaida);
    servidor.stderr.on("data", lerSaida);
    servidor.on("error", (erro) => {
      clearTimeout(limite);
      reject(erro);
    });
    servidor.on("exit", (codigo) => {
      clearTimeout(limite);
      reject(new Error(`next start encerrou com código ${codigo}:\n${saida}`));
    });
  });
}
