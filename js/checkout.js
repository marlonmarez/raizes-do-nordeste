// Simulação do serviço externo de pagamento

function processarPagamento() {

    const resultado = document.getElementById(
        "simulacao-pagamento"
    ).value;

    return {
        aprovado: resultado === "aprovado",
        transacao: "TR-" + Date.now(),
        operadora: "Raizes Pay (Simulado)"
    };
}

if (localStorage.getItem("clienteLogado") !== "true") {

    sessionStorage.setItem("retornoLogin", "checkout.html");

    window.location.replace("login.html");

}

(function () {

    const unidadeId = localStorage.getItem("unidadeSelecionada");

    let carrinho = JSON.parse(
        localStorage.getItem("carrinho") || "[]"
    );

    const unidade = unidades.find(function (item) {
        return item.id === unidadeId;
    });

    if (!unidade) {
        window.location.replace("unidades.html");
        return;
    }

    if (carrinho.length === 0) {
        window.location.replace("carrinho.html");
        return;
    }

    let subtotal = 0;
    let taxaEntrega = unidade.taxaEntrega;
    let total = 0;
    let itensPedido = [];

    const form = document.getElementById("form-checkout");

    function formatarPreco(valor) {

        return valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    function carregarPedido() {

        subtotal = 0;
        itensPedido = [];

        for (let i = 0; i < carrinho.length; i++) {

            const item = carrinho[i];

            const produto = produtos.find(function (p) {
                return p.id === item.id;
            });

            if (!produto ||
                !Number.isInteger(item.quantidade) ||
                item.quantidade < 1 ||
                item.quantidade > estoqueDisponivel(produto, unidadeId)) {

                window.location.replace("carrinho.html");
                return false;
            }

            if (produto.unidade !== "todas" &&
                produto.unidade !== unidadeId) {

                window.location.replace("carrinho.html");
                return false;
            }

            const valorItem = produto.preco * item.quantidade;

            subtotal += valorItem;

            itensPedido.push({
                id: produto.id,
                nome: produto.nome,
                preco: produto.preco,
                quantidade: item.quantidade,
                imagem: produto.imagem
            });
        }

        return true;
    }

    function mostrarResumo() {

        const lista = document.getElementById("produtos-checkout");

        lista.innerHTML = "";

        let quantidadeTotal = 0;

        for (let i = 0; i < itensPedido.length; i++) {

            const item = itensPedido[i];

            quantidadeTotal += item.quantidade;

            lista.innerHTML += `
                <div class="produto-checkout">

                    <img src="../assets/img/produtos/${item.imagem}"
                         alt="${item.nome}">

                    <div class="produto-checkout-info">

                        <strong>${item.nome}</strong>

                        <small>
                            Quantidade: ${item.quantidade}
                        </small>

                        <span>
                            ${formatarPreco(item.preco * item.quantidade)}
                        </span>

                    </div>

                </div>
            `;
        }

        document.getElementById("contador-carrinho").textContent =
            quantidadeTotal;

        atualizarTotal();
    }

    function atualizarTotal() {

        const recebimento = document.querySelector(
            'input[name="recebimento"]:checked'
        ).value;

        const entrega = recebimento === "entrega";

        taxaEntrega = entrega ? unidade.taxaEntrega : 0;

        total = Math.round(
            (subtotal + taxaEntrega) * 100
        ) / 100;

        document.getElementById("campos-entrega").hidden =
            !entrega;

        document.getElementById("endereco-retirada").hidden =
            entrega;

        const campos = document.querySelectorAll(
            "#campos-entrega input"
        );

        for (let i = 0; i < campos.length; i++) {

            campos[i].disabled = !entrega;

            campos[i].required =
                entrega && campos[i].id !== "complemento";
        }

        document.getElementById("subtotal-checkout").textContent =
            formatarPreco(subtotal);

        document.getElementById("taxa-checkout").textContent =
            entrega ? formatarPreco(taxaEntrega) : "Grátis";

        document.getElementById("total-checkout").textContent =
            formatarPreco(total);
    }

    function mostrarErro(texto) {

        const erro = document.getElementById("erro-checkout");

        erro.textContent = texto;
        erro.hidden = false;
    }

    function confirmarPedido(evento) {

        evento.preventDefault();

        document.getElementById("erro-checkout").hidden = true;

        if (!form.reportValidity()) {
            return;
        }

        // Confere o carrinho novamente antes de registrar a compra.
        carrinho = JSON.parse(localStorage.getItem("carrinho") || "[]");
        if (localStorage.getItem("clienteLogado") !== "true" ||
            localStorage.getItem("unidadeSelecionada") !== unidadeId ||
            carrinho.length === 0) {
            window.location.replace("carrinho.html");
            return;
        }

        if (!carregarPedido()) {
            return;
        }

        atualizarTotal();

        const recebimento = document.querySelector(
            'input[name="recebimento"]:checked'
        ).value;

        const pagamento = document.querySelector(
            'input[name="pagamento"]:checked'
        ).value;

        const nome = document.getElementById("nome").value.trim();

        const endereco = document.getElementById("endereco").value.trim();

        const numero = document.getElementById("numero").value.trim();

        const bairro = document.getElementById("bairro").value.trim();

        const complemento =
            document.getElementById("complemento").value.trim();

        if (nome.length < 2) {
            mostrarErro("Informe um nome válido.");
            return;
        }

        if (recebimento === "entrega" &&
            (!endereco || !numero || !bairro)) {

            mostrarErro("Preencha os dados de entrega.");
            return;
        }

        const botao = document.getElementById("confirmar-pedido");

        botao.disabled = true;
        botao.textContent = "Confirmando pedido...";

        const pedidos = JSON.parse(
            localStorage.getItem("pedidos") || "[]"
        );

        const agora = Date.now();


        const resultadoPagamento = processarPagamento();

        if (!resultadoPagamento.aprovado) {

            // Uma recusa não gera pedido nem altera o estoque.
            const tentativas = JSON.parse(localStorage.getItem("tentativasPagamento") || "[]");
            tentativas.push({ transacao: resultadoPagamento.transacao,
                unidade: unidadeId, aprovado: false, criadoEm: agora });
            localStorage.setItem("tentativasPagamento", JSON.stringify(tentativas));

            document.getElementById("erro-checkout").textContent =
                "Pagamento recusado. Tente novamente.";

            document.getElementById("erro-checkout").hidden = false;

            botao.disabled = false;
            botao.textContent = "Confirmar pedido";

            return;
        }

        const pedido = {

            id: "RN-" + agora,

            unidade: unidade.id,

            nomeUnidade: unidade.nome,

            canal: localStorage.getItem("canalAtendimento") || "Web",
            clienteId: "cliente-demo",

            itens: itensPedido,

            recebimento: recebimento,

            pagamento: pagamento,

            pagamentoAprovado: resultadoPagamento.aprovado,
            transacao: resultadoPagamento.transacao,
            operadora: resultadoPagamento.operadora,

            subtotal: Math.round(subtotal * 100) / 100,

            taxaEntrega: taxaEntrega,

            total: total,

            criadoEm: agora,

            status: 1,

            pontosCreditados: false

        };

        pedidos.push(pedido);

        try {

            localStorage.setItem(
                "pedidos",
                JSON.stringify(pedidos)
            );

            localStorage.setItem(
                "pedidoAtual",
                pedido.id
            );

            localStorage.removeItem("carrinho");

            window.location.replace("acompanhamento.html");

        } catch (erro) {

            mostrarErro(
                "Não foi possível salvar o pedido neste navegador."
            );

            botao.disabled = false;
            botao.textContent = "Confirmar pedido";
        }
    }

    document.getElementById("unidade-checkout").textContent =
        unidade.nome + " - " + unidade.estado +
        " | " + unidade.bairro;

    document.getElementById("tempo-entrega").textContent =
        unidade.tempoEntrega;

    document.getElementById("tempo-retirada").textContent =
        unidade.tempoRetirada;

    document.getElementById("endereco-retirada").textContent =
        "Retirada em: " + unidade.endereco +
        " - " + unidade.bairro;

    const opcoes = document.querySelectorAll(
        'input[name="recebimento"]'
    );

    for (let i = 0; i < opcoes.length; i++) {

        opcoes[i].addEventListener(
            "change",
            atualizarTotal
        );
    }

    form.addEventListener("submit", confirmarPedido);

    if (carregarPedido()) {
        mostrarResumo();
    }

})();
