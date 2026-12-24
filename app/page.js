import Confete from "./confete";

const tabNewsUrl = "https://www.tabnews.com.br";
const formatarTotal = new Intl.NumberFormat("pt-BR");

async function buscarTotal() {
  try {
    const resposta = await fetch(
      `${tabNewsUrl}/api/v1/contents?strategy=new&page=1&per_page=1`,
      { cache: "no-store", signal: AbortSignal.timeout(5000) },
    );

    const total = resposta.headers.get("x-pagination-total-rows");
    if (resposta.ok && total && /^\d+$/.test(total)) {
      return Number(total);
    }
  } catch {
    // A página continua disponível se a API falhar ou demorar.
  }

  return null;
}

export default async function Home() {
  const total = await buscarTotal();

  return (
    <main>
      <Confete />
      <h1>Em Manutenção</h1>
      <p className="descricao">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p className="total">
        {total === null ? (
          "Total de conteúdos indisponível no momento."
        ) : (
          <>
            <strong>{formatarTotal.format(total)}</strong> conteúdos publicados
          </>
        )}
      </p>
      <a href={tabNewsUrl}>
        Visitar o TabNews oficial <span aria-hidden="true">↗</span>
      </a>
    </main>
  );
}
