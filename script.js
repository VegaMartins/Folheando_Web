//serve para encontrar os elementos do HTML e manipula-los 
const formulario = document.querySelector("#form-livro");
const campoTitulo = document.querySelector("#titulo");
const campoAutor = document.querySelector("#autor");
const campoStatus = document.querySelector("#status");
const campoBusca = document.querySelector("#busca");
const listaLivros = document.querySelector("#lista-livros");
const contador = document.querySelector("#contador");
const mensagem = document.querySelector("#mensagem");
const avisoVazio = document.querySelector("#vazio");
const botoesFiltro = document.querySelectorAll("[data-filtro]");
const dialogDetalhes = document.querySelector("#dialog-detalhes");
const formDetalhes = document.querySelector("#form-detalhes");
const nomeLivroDetalhes = document.querySelector("#nome-livro-detalhes");
const campoDetalheStatus = document.querySelector("#detalhe-status");
const campoDetalheNota = document.querySelector("#detalhe-nota");
const campoDetalheReview = document.querySelector("#detalhe-review");
const campoDetalheFavorito = document.querySelector("#detalhe-favorito");
let indiceLivroDetalhes = null;


//livros estão sendo guardados em uma lista
let livrosIniciais = [
  { titulo: "Nome do Livro", autor: "Autor", status: "lido" },
  { titulo: "Nome do Livro", autor: "Autor", status: "lido" },
  { titulo: "Nome do Livro", autor: "Autor", status: "quero-ler" },
  { titulo: "Nome do Livro", autor: "Autor", status: "lendo" },
  { titulo: "Nome do Livro", autor: "Autor", status: "quero-ler" }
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

//aqui a lista visível é limpa e cria novamente um cartão para cada objeto
// divide os livros em fileiras de cinco e coloca uma prateleira sob cada fileira
function desenharLista() {
  listaLivros.textContent = "";

  const largura = window.innerWidth;
  const quantidadePorFileira = largura <= 480 ? 2 : largura <= 760 ? 3 : 5;

  for (let inicio = 0; inicio < livros.length; inicio += quantidadePorFileira) {
    const fileira = document.createElement("div");
    fileira.className = "fileira";
    fileira.style.setProperty("--livros-por-fileira", quantidadePorFileira);

    const livrosDaFileira = livros.slice(inicio, inicio + quantidadePorFileira);
    livrosDaFileira.forEach((livro, posicao) => {
      fileira.append(criarLivro(livro, inicio + posicao));
    });

    const tabua = document.createElement("div");
    tabua.className = "tabua";
    tabua.setAttribute("aria-hidden", "true");
    listaLivros.append(fileira, tabua);
  }

  atualizarLista();
}

function atualizarLista() { // aqui atualiza a lista conforme busca e filtro
  const termo = campoBusca.value.trim().toLowerCase();
  const livros = listaLivros.querySelectorAll(".livro"); // procura todos os elementos com a classe livro dentro da lista
  let quantidadeVisivel = 0;

  livros.forEach((livro) => { /// percorre os cartões de livro, um por um
    const textoLivro = livro.textContent.toLowerCase();
    const statusCorresponde = filtroAtual === "todos" || (filtroAtual === "favoritos" ? livro.dataset.favorito === "true" : livro.dataset.status === filtroAtual); //condição verifica se o livro passa pelo filtro
    const buscaCorresponde = textoLivro.includes(termo); // verifica se  o livro tem o termo que foi digitado 
    const mostrar = statusCorresponde && buscaCorresponde;

    livro.hidden = !mostrar; // prop hidden esconde o livro quando mostrar é falso 
    if (mostrar) quantidadeVisivel += 1;
  });

  listaLivros.querySelectorAll(".fileira").forEach((fileira) => {
    const temLivroVisivel = [...fileira.querySelectorAll(".livro")].some((livro) => !livro.hidden);
    fileira.hidden = !temLivroVisivel;
    if (fileira.nextElementSibling?.classList.contains("tabua")) {
      fileira.nextElementSibling.hidden = !temLivroVisivel;
    }
  });

  ///atualiza o contador e o aviso, e mostra o total cadastrado
  const total = livros.length;
  contador.textContent = total === 1 ? "1 livro" : `${total} livros`;
  avisoVazio.hidden = quantidadeVisivel !== 0;
}


//evento de enviar o formulario
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // cancela o comportamento de recarregar a tela

  const titulo = campoTitulo.value.trim();
  const autor = campoAutor.value.trim() || "Autor desconhecido";
  const status = campoStatus.value;

  if (!titulo) return; // se o tttulo estiver vazio a função para aqui

  const novoLivro = { titulo: titulo, autor: autor, status: status, nota: 0, review: "", favorito: false };
  livros.push(novoLivro);
  salvarLivros();

  formulario.reset();
  mensagem.textContent = `“${titulo}” foi adicionado à estante.`; // msg de confirmação
  desenharLista(); // refaz a filtragem e atualiza o contador
  campoTitulo.focus(); //  coloca o cursor novamente no campo do título

});
// eventos de cliques nos botões de editar e remover 
listaLivros.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-acao]");
  if (!botao) return;

  const indice = Number(botao.dataset.indice);
  const livro = livros[indice];
  if (!livro) return;

  if (botao.dataset.acao === "detalhes") {
    indiceLivroDetalhes = indice;
    nomeLivroDetalhes.textContent = livro.titulo;
    campoDetalheStatus.value = livro.status;
    campoDetalheNota.value = String(livro.nota || 0);
    campoDetalheReview.value = livro.review || "";
    campoDetalheFavorito.checked = Boolean(livro.favorito);
    dialogDetalhes.showModal();
    return;
  }


  if (botao.dataset.acao === "remover") {
    const confirmou = window.confirm(`Remover “${livro.titulo}” da estante?`);
    if (!confirmou) return;

    livros.splice(indice, 1);
    salvarLivros();
    mensagem.textContent = `“${livro.titulo}” foi removido.`;
    desenharLista();
    return;
  }

  if (botao.dataset.acao === "editar") {
    const titulo = window.prompt("Título do livro:", livro.titulo);
    if (titulo === null) return;

    const autor = window.prompt("Autor do livro:", livro.autor);
    if (autor === null) return;

    const status = window.prompt(
      "Status: digite quero-ler, lendo ou lido",
      livro.status
    );
    if (status === null) return;

    const statusValido = ["quero-ler", "lendo", "lido"].includes(status.trim());
    if (!titulo.trim() || !statusValido) {
      window.alert("Informe um título e um status válido: quero-ler, lendo ou lido.");
      return;
    }

    livros[indice] = {
      titulo: titulo.trim(),
      autor: autor.trim() || "Autor desconhecido",
      status: status.trim()
    };
    salvarLivros();
    mensagem.textContent = `“${titulo.trim()}” foi atualizado.`;
    desenharLista();
  }
});

// Salva no objeto o que a pessoa alterou na janela de detalhes.
formDetalhes.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (indiceLivroDetalhes === null) return;

  const livro = livros[indiceLivroDetalhes];
  if (!livro) return;

  livro.status = campoDetalheStatus.value;
  livro.nota = Number(campoDetalheNota.value);
  livro.review = campoDetalheReview.value.trim();
  livro.favorito = campoDetalheFavorito.checked;

  salvarLivros();
  dialogDetalhes.close();
  mensagem.textContent = `Os detalhes de “${livro.titulo}” foram salvos.`;
  indiceLivroDetalhes = null;
  desenharLista();
});

document.querySelector("#fechar-detalhes").addEventListener("click", () => {
  dialogDetalhes.close();
  indiceLivroDetalhes = null;
});


campoBusca.addEventListener("input", atualizarLista);

// aqui faz os os botões de filtro funcionarem
botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    filtroAtual = botao.dataset.filtro;

    botoesFiltro.forEach((outroBotao) => { // aqui mostra qual filtro está clicado
      outroBotao.classList.remove("filtro-ativo");
    });
    botao.classList.add("filtro-ativo");

    atualizarLista();
  });
});

desenharLista(); 
window.addEventListener("resize", desenharLista);
