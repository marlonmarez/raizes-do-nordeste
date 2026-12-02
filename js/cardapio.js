if (localStorage.getItem("clienteLogado") !== "true") {

    sessionStorage.setItem("retornoLogin", "cardapio.html");

    window.location.replace("login.html");

}

const unidadeId = localStorage.getItem("unidadeSelecionada");

let unidadeAtual = null;
let categoriaAtual = "todos";
let tempoMensagem;
let termoPesquisa = "";

let carrinho = JSON.parse(
    localStorage.getItem("carrinho") || "[]"
);

const categorias = [
    { id: "regionais", nome: "Especialidades regionais" },
    { id: "principais", nome: "Pratos principais" },
    { id: "lanches", nome: "Café da manhã e lanches" },
    { id: "sobremesas", nome: "Sobremesas" },
    { id: "bebidas", nome: "Bebidas" }
];

function carregarUnidade() {

    for (let i = 0; i < unidades.length; i++) {

        if (unidades[i].id === unidadeId) {
            unidadeAtual = unidades[i];
            break;
        }
    }

    if (unidadeAtual === null) {
        window.location.href = "unidades.html";
        return;
    }

    document.getElementById("nome-unidade").textContent =
        unidadeAtual.nome + " - " + unidadeAtual.estado +
        " | " + unidadeAtual.bairro;

    document.getElementById("tempo-unidade").textContent =
        "Entrega: " + unidadeAtual.tempoEntrega +
        " | Retirada: " + unidadeAtual.tempoRetirada;

    mostrarProdutos("todos");
    atualizarContador();
}

function formatarPreco(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function quantidadeNoCarrinho(id) {

    for (let i = 0; i < carrinho.length; i++) {

        if (carrinho[i].id === id) {
            return carrinho[i].quantidade;
        }
    }

    return 0;
}

// Retira acentos para facilitar a busca pelo nome do prato.
function normalizarPesquisa(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function mostrarProdutos(categoria) {

    const lista = document.getElementById("lista-produtos");

    lista.innerHTML = "";

    for (let i = 0; i < categorias.length; i++) {

        const grupo = categorias[i];

        if (categoria !== "todos" && categoria !== grupo.id) {
            continue;
        }

        let cards = "";

        for (let j = 0; j < produtos.length; j++) {

            const produto = produtos[j];

            if (produto.categoria !== grupo.id) {
                continue;
            }

            if (produto.unidade !== "todas" &&
                produto.unidade !== unidadeId) {
                continue;
            }

            if (!normalizarPesquisa(produto.nome).includes(termoPesquisa)) {
                continue;
            }

            let botao = "";

            if (estoqueDisponivel(produto, unidadeId) === 0) {

                botao = `
                    <button class="botao-adicionar" disabled>
                        Indisponível
                    </button>
                `;

            } else if (quantidadeNoCarrinho(produto.id) >= estoqueDisponivel(produto, unidadeId)) {

                botao = `
                    <button class="botao-adicionar" disabled>
                        Limite atingido
                    </button>
                `;

            } else {

                botao = `
                    <button class="botao-adicionar"
                            onclick="adicionarProduto(${produto.id})">
                        + Adicionar
                    </button>
                `;
            }

            cards += `
                <article class="card-produto">

                    <img src="../assets/img/produtos/${produto.imagem}"
                         alt="${produto.nome}"
                         loading="lazy">

                    <div class="produto-conteudo">

                        <h3>${produto.nome}</h3>

                        <p>${produto.descricao}</p>

                        <div class="produto-inferior">

                            <strong class="preco-produto">
                                ${formatarPreco(produto.preco)}
                            </strong>

                            ${botao}

                        </div>

                    </div>

                </article>
            `;
        }

        if (cards !== "") {

            lista.innerHTML += `
                <section class="secao-cardapio">

                    <h2>${grupo.nome}</h2>

                    <div class="grade-produtos">
                        ${cards}
                    </div>

                </section>
            `;
        }
    }

    if (!lista.innerHTML.trim()) {
        lista.textContent = "Nenhum produto encontrado.";
    }
}

function filtrar(categoria, botao) {

    categoriaAtual = categoria;

    const filtros = document.querySelectorAll(".filtro");

    for (let i = 0; i < filtros.length; i++) {
        filtros[i].classList.remove("ativo");
    }

    botao.classList.add("ativo");

    mostrarProdutos(categoria);
}

function adicionarProduto(id) {

    let produto = null;

    for (let i = 0; i < produtos.length; i++) {

        if (produtos[i].id === id) {
            produto = produtos[i];
            break;
        }
    }

    if (produto === null || estoqueDisponivel(produto, unidadeId) === 0) {
        return;
    }

    if (produto.unidade !== "todas" &&
        produto.unidade !== unidadeId) {
        return;
    }

    if (quantidadeNoCarrinho(id) >= estoqueDisponivel(produto, unidadeId)) {
        mostrarMensagem("Limite de estoque atingido.");
        return;
    }

    let encontrado = false;

    for (let i = 0; i < carrinho.length; i++) {

        if (carrinho[i].id === id) {

            carrinho[i].quantidade++;
            encontrado = true;
            break;
        }
    }

    if (!encontrado) {

        carrinho.push({
            id: produto.id,
            quantidade: 1
        });
    }

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    atualizarContador();

    if (quantidadeNoCarrinho(id) >= estoqueDisponivel(produto, unidadeId)) {
        mostrarProdutos(categoriaAtual);
    }

    mostrarMensagem(produto.nome + " adicionado ao carrinho!");
}

function atualizarContador() {

    let total = 0;

    for (let i = 0; i < carrinho.length; i++) {
        total += carrinho[i].quantidade;
    }

    document.getElementById("contador-carrinho").textContent = total;
}

function mostrarMensagem(texto) {

    const mensagem = document.getElementById("mensagem-produto");

    mensagem.textContent = texto;
    mensagem.classList.add("visivel");

    clearTimeout(tempoMensagem);

    tempoMensagem = setTimeout(function () {
        mensagem.classList.remove("visivel");
    }, 2500);
}

carregarUnidade();

// Pesquisa de produtos

const campoPesquisa = document.getElementById("pesquisa-produto");

campoPesquisa.addEventListener("input", function () {

    termoPesquisa = normalizarPesquisa(campoPesquisa.value);

    mostrarProdutos(categoriaAtual);

});