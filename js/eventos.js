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
      ...livro,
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
