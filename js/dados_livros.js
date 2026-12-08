//livros estão sendo guardados em uma lista
let livrosIniciais = [
{ titulo: "Dom Casmurro", autor: "Machado de Assis", status: "lido" },
  { titulo: "Olhos d'Água", autor: "Conceição Evaristo", status: "quero-ler" },
  { titulo: "Grande Sertão: Veredas", autor: "João G. Rosa", status: "quero-ler" },
  { titulo: "A Hora da Estrela", autor: "Clarice Lispector", status: "lendo" },
  { titulo: "Vidas Secas", autor: "Graciliano Ramos", status: "lido" }
];

const livrosSalvos = localStorage.getItem("folheando-livros");//procura no navegador uma info guardada com a chave
let livros = livrosSalvos ? JSON.parse(livrosSalvos) : livrosIniciais;

function salvarLivros() {// função q guarda a lista
  localStorage.setItem("folheando-livros", JSON.stringify(livros));
}
// variável q registra o filtro atual
let filtroAtual = "todos";
//recebe o valor interno do status e devolve o texto que sera mostrado no cartão de livro
function nomeDoStatus(status) {
  if (status === "lendo") return "Lendo";
  if (status === "lido") return "Lido";
  return "Quero ler";
}

//serve pra criar um novo cartão de livro
// Cria um cartão com capa para um objeto livro.
function criarLivro(livro, indice) {
  const item = document.createElement("article");
  item.className = "livro";
  item.dataset.status = livro.status;
  item.dataset.favorito = String(Boolean(livro.favorito));

  const capa = document.createElement("button");
  capa.type = "button";
  capa.className = "capa";
  capa.dataset.acao = "detalhes";
  capa.dataset.indice = indice;
  capa.setAttribute("aria-label", `Ver detalhes de ${livro.titulo}, de ${livro.autor || "Autor desconhecido"}`);

  const paletaCapas = ["#56366f", "#225b5c", "#8a3d48", "#8a642c", "#344d78", "#45613f"];
  capa.style.backgroundColor = paletaCapas[indice % paletaCapas.length];

  const autorCapa = document.createElement("span");
  autorCapa.className = "autor-capa";
  autorCapa.textContent = livro.autor || "Autor desconhecido";

  const tituloCapa = document.createElement("span");
  tituloCapa.className = "titulo-capa";
  tituloCapa.textContent = livro.titulo;
  capa.append(autorCapa, tituloCapa);

  if (livro.favorito) {
    const coracao = document.createElement("span");
    coracao.className = "coracao-capa";
    coracao.textContent = "♥";
    capa.append(coracao);
  }

  const informacoes = document.createElement("div");
  informacoes.className = "info-livro";
  const statusLivro = document.createElement("span");
  statusLivro.className = "status-livro";
  statusLivro.textContent = nomeDoStatus(livro.status);
  const notaLivro = document.createElement("span");
  notaLivro.className = "nota-livro";
  notaLivro.textContent = livro.nota ? `${"★".repeat(livro.nota)}${"☆".repeat(5 - livro.nota)}` : "Sem nota";
  informacoes.append(statusLivro, notaLivro);

  const acoes = document.createElement("div");
  acoes.className = "acoes-livro";
  const botaoEditar = document.createElement("button");
  botaoEditar.type = "button";
  botaoEditar.textContent = "Editar";
  botaoEditar.dataset.acao = "editar";
  botaoEditar.dataset.indice = indice;
  const botaoRemover = document.createElement("button");
  botaoRemover.type = "button";
  botaoRemover.textContent = "Remover";
  botaoRemover.dataset.acao = "remover";
  botaoRemover.dataset.indice = indice;
  botaoRemover.className = "botao-remover";
  acoes.append(botaoEditar, botaoRemover);

  item.append(capa, informacoes, acoes);
  return item;
}
