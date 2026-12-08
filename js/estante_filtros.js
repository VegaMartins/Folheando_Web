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
