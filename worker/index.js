/**
 * Worker mínimo da PH Filtros: força HTTPS, redireciona endereços antigos
 * e entrega os arquivos estáticos.
 * O redirecionamento é feito aqui para não alterar configurações globais
 * da zona conectfly.com.br (que atende outros sites).
 */

// Páginas da versão anterior do site → novas páginas (301 preserva o SEO).
const REDIRECTS = {
  "/solucoes/filtros-residenciais": "/produtos/filtros-e-refis",
  "/solucoes/purificadores-de-agua": "/produtos/purificadores",
  "/solucoes/filtros-comerciais": "/produtos?uso=comercial",
  "/solucoes/sistemas-de-filtragem": "/servicos",
  "/solucoes/refis-e-acessorios": "/produtos/filtros-e-refis",
  "/solucoes/instalacao-e-manutencao": "/servicos",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.protocol === "http:") {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const target = REDIRECTS[path];
    if (target) return Response.redirect(new URL(target, url.origin).toString(), 301);
    return env.ASSETS.fetch(request);
  },
};
