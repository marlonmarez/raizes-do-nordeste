
(function () {

    const unidadeId = localStorage.getItem("unidadeSelecionada");

    let carrinho = JSON.parse(
        localStorage.getItem("carrinho") || "[]"
    );

    const unidade = unidades.find(function (item) {
        return item.id === unidadeId;
    });

    function formatarPreco(valor) {

        return valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    function buscarProduto(id) {

        return produtos.find(function (produto) {
            return produto.id === id;
        });
    }

    function salvarCarrinho() {

        localStorage.setItem(
            "carrinho",
            JSON.stringify(carrinho)
        );
    }

    function validarCarrinho() {

        carrinho = carrinho.filter(function (item) {

            const produto = buscarProduto(item.id);

            if (!produto || !unidade || estoqueDisponivel(produto, unidadeId) <= 0) {
                return false;
            }

            if (produto.unidade !== "todas" &&
                produto.unidade !== unidadeId) {
                return false;
            }

            if (!Number.isInteger(item.quantidade) ||
                item.quantidade <= 0) {
                return false;
            }

            if (item.quantidade > estoqueDisponivel(produto, unidadeId)) {
                item.quantidade = estoqueDisponivel(produto, unidadeId);
            }

            return true;
        });

        salvarCarrinho();
    }

    function mostrarCarrinho() {

        const lista = document.getElementById("itens-carrinho");
        const vazio = document.getElementById("carrinho-vazio");
        const conteudo = document.getElementById("conteudo-carrinho");

        lista.innerHTML = "";

        let subtotal = 0;
        let quantidadeTotal = 0;

        for (let i = 0; i < carrinho.length; i++) {

            const item = carrinho[i];
            const produto = buscarProduto(item.id);

            if (!produto) {
                continue;
            }

            const valorItem = produto.preco * item.quantidade;

            subtotal += valorItem;
            quantidadeTotal += item.quantidade;

            lista.innerHTML += `
                <article class="item-carrinho">

                    <img src="../assets/img/produtos/${produto.imagem}"
                         alt="${produto.nome}">

                    <div class="item-carrinho-info">

                        <h3>${produto.nome}</h3>

                        <p>${formatarPreco(produto.preco)} por unidade</p>

                        <div class="item-carrinho-acoes">

                            <div class="controle-quantidade">

                                <button
                                    aria-label="Diminuir quantidade"
                                    onclick="alterarQuantidade(${produto.id}, -1)"
                                    ${item.quantidade <= 1 ? "disabled" : ""}>
                                    −
                                </button>

                                <span>${item.quantidade}</span>

                                <button
                                    aria-label="Aumentar quantidade"
                                    onclick="alterarQuantidade(${produto.id}, 1)"
                                    ${item.quantidade >= estoqueDisponivel(produto, unidadeId) ? "disabled" : ""}>
                                    +
                                </button>

                            </div>

                            <button class="remover-produto"
                                    onclick="removerProduto(${produto.id})">
                                Remover
                            </button>

                        </div>

                    </div>

                    <strong class="valor-item">
                        ${formatarPreco(valorItem)}
                    </strong>

                </article>
            `;
        }

        vazio.hidden = carrinho.length !== 0;
        conteudo.hidden = carrinho.length === 0;

        document.getElementById("contador-carrinho").textContent =
            quantidadeTotal;

        document.getElementById("total-itens").textContent =
            quantidadeTotal;

        document.getElementById("subtotal").textContent =
            formatarPreco(subtotal);

        document.getElementById("total-carrinho").textContent =
            formatarPreco(subtotal);
    }

    window.alterarQuantidade = function (id, alteracao) {

        const produto = buscarProduto(id);

        if (!produto) {
            return;
        }

        for (let i = 0; i < carrinho.length; i++) {

            if (carrinho[i].id === id) {

                const novaQuantidade =
                    carrinho[i].quantidade + alteracao;

                if (novaQuantidade >= 1 &&
                    novaQuantidade <= estoqueDisponivel(produto, unidadeId)) {

                    carrinho[i].quantidade = novaQuantidade;
                }

                break;
            }
        }

        salvarCarrinho();
        mostrarCarrinho();
    };

    window.removerProduto = function (id) {

        carrinho = carrinho.filter(function (item) {
            return item.id !== id;
        });

        salvarCarrinho();
        mostrarCarrinho();
    };

    if (unidade) {

        document.getElementById("unidade-carrinho").textContent =
            unidade.nome + " - " + unidade.estado +
            " | " + unidade.bairro;

    } else {

        document.getElementById("unidade-carrinho").textContent =
            "Nenhuma unidade selecionada.";
    }

    validarCarrinho();
    mostrarCarrinho();

})();
