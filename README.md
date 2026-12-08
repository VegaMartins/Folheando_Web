# Folheando Web 📚

**Uma estante de livros feita com HTML, CSS e JavaScript puro.**

Projeto inspirado no meu app **Folheando**, que fiz em Flutter, refeito para a web para praticar os conceitos iniciais de JavaScript, sem frameworks e sem bibliotecas.

🔗 **Veja funcionando:**[https://folheandoweb.vercel.app]

## Print da Interface

![Estante no computador](img/estante.png)

## Funcionalidades

- Estante com prateleiras
- Busca por título ou autor
- Filtros: Todos, Lendo, Quero ler, Lidos e Favoritos
- Nota com estrelas, review e favoritos
- Adicionar, editar e remover livros
- Dados salvos no navegador (localStorage), então a estante continua ali depois de fechar a página
- Layout responsivo: a quantidade de livros por prateleira muda conforme o tamanho da tela

## Tecnologias utilizadas

- **HTML5**: estrutura da página, incluindo `<form>` e `<dialog>`
- **CSS3**: layout com Flexbox e Grid, variáveis CSS e media queries
- **JavaScript (ES6+)**: sem frameworks
- **localStorage + JSON**: para guardar os dados no navegador
- **Google Fonts**: DM Sans e Fraunces
- **Vercel**: hospedagem

## Conceitos de JavaScript praticados

Objetos, arrays, funções, condicionais, laços, `filter`, manipulação do DOM, eventos, localStorage e JSON.

## Como executar

Não precisa instalar nada.

1. Clone o repositório:
   ```bash
   git clone https://github.com/VegaMartins/Folheando_Web.git
   ```
2. Entre na pasta e abra o arquivo `index.html` no navegador (dois cliques nele já funcionam).

Se preferir, use a extensão **Live Server** do VS Code.

## Estrutura do projeto

```
Folheando_Web/
├── index.html            # estrutura da página
├── css/
│   └── style.css         # estilos e responsividade
└── js/
    ├── elementos.js      # seleciona os elementos do HTML
    ├── dados_livros.js   # lista de livros, localStorage e criação dos cartões
    ├── estante_filtros.js# desenha a estante e aplica busca e filtros
    └── eventos.js        # formulário, cliques, janela de detalhes e filtros
```

## Como funciona

1. Os livros ficam em uma lista (array) de objetos: `{ titulo, autor, status, nota, review, favorito }`.
2. Quando a página abre, o código procura essa lista no `localStorage`. Se não encontra, usa uma lista inicial.
3. `desenharLista()` cria um cartão para cada livro e agrupa em fileiras, com uma prateleira embaixo de cada uma.
4. `atualizarLista()` esconde ou mostra os cartões conforme o texto da busca e o filtro escolhido.
5. Toda alteração (adicionar, editar, remover, avaliar) chama `salvarLivros()`, que grava a lista de volta no navegador.

## Autora

Feito por [@VegaMartins](https://github.com/VegaMartins) como projeto da **Ada's Academy**. 💜
