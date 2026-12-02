
(function () {

    const pedidoId = localStorage.getItem("pedidoAtual");

    let pedidos = JSON.parse(
        localStorage.getItem("pedidos") || "[]"
    );

    let pedido = pedidos.find(function (item) {
        return item.id === pedidoId;
    });

    if (!pedido) {

        document.getElementById("sem-pedido").hidden = false;

        return;
    }

    document.getElementById("conteudo-pedido").hidden = false;

    const unidade = unidades.find(function (item) {
        return item.id === pedido.unidade;
    });

    let intervalo;
    let ultimoStatus = -1;

    const etapas = [
        {
            titulo: "Pedido recebido",
            descricao: "Recebemos seu pedido com sucesso."
        },
        {
            titulo: "Pagamento aprovado",
            descricao: "Seu pagamento simulado foi confirmado."
        },
        {
            titulo: "Em preparação",
            descricao: "Nossa cozinha está preparando seu pedido."
        },
        {
            titulo: pedido.recebimento === "entrega"
                ? "Saiu para entrega"
                : "Pronto para retirada",

            descricao: pedido.recebimento === "entrega"
                ? "Seu pedido está a caminho."
                : "Seu pedido está disponível na unidade."
        },
        {
            titulo: "Pedido concluído",
            descricao: "Obrigado por escolher o Raízes do Nordeste!"
        }
    ];

    function formatarPreco(valor) {

        return valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    function mostrarResumo() {

        document.getElementById("numero-pedido").textContent =
            pedido.id;

        document.getElementById("data-pedido").textContent =
            new Date(pedido.criadoEm).toLocaleString("pt-BR");

        document.getElementById("unidade-pedido").textContent =
            pedido.nomeUnidade;

        document.getElementById("recebimento-pedido").textContent =
            pedido.recebimento === "entrega"
                ? "Entrega"
                : "Retirada na unidade";

        document.getElementById("pagamento-pedido").textContent =
            pedido.pagamento + " (simulado)";

        if (unidade) {

            document.getElementById("previsao-pedido").textContent =
                pedido.recebimento === "entrega"
                    ? unidade.tempoEntrega
                    : unidade.tempoRetirada;
        }

        const lista = document.getElementById("produtos-pedido");

        lista.innerHTML = "";

        for (let i = 0; i < pedido.itens.length; i++) {

            const item = pedido.itens[i];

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

        document.getElementById("subtotal-pedido").textContent =
            formatarPreco(pedido.subtotal);

        document.getElementById("taxa-pedido").textContent =
            pedido.taxaEntrega === 0
                ? "Grátis"
                : formatarPreco(pedido.taxaEntrega);

        document.getElementById("total-pedido").textContent =
            formatarPreco(pedido.total);
    }

    function mostrarEtapas(status) {

        const lista = document.getElementById("etapas-pedido");

        lista.innerHTML = "";

        for (let i = 0; i < etapas.length; i++) {

            let classe = "";
            let simbolo = i + 1;

            if (i <= status) {
                classe = "concluida";
                simbolo = "✓";
            }

            lista.innerHTML += `
                <div class="etapa-pedido ${classe}">

                    <div class="circulo-etapa">
                        ${simbolo}
                    </div>

                    <div class="texto-etapa">

                        <h3>${etapas[i].titulo}</h3>

                        <p>${etapas[i].descricao}</p>

                    </div>

                </div>
            `;
        }

        document.getElementById("situacao-pedido").textContent =
            etapas[status].titulo;
    }

    function atualizarPedido() {

        pedidos = JSON.parse(
            localStorage.getItem("pedidos") || "[]"
        );

        pedido = pedidos.find(function (item) {
            return item.id === pedidoId;
        });

        if (!pedido) {

            clearInterval(intervalo);

            window.location.reload();

            return;
        }

        const segundos = Math.floor(
            (Date.now() - pedido.criadoEm) / 1000
        );

        let status = 1;

        if (segundos >= 15) {

            status = 4;

        } else if (segundos >= 10) {

            status = 3;

        } else if (segundos >= 5) {

            status = 2;
        }

        status = Math.max(status, pedido.status);

        let salvar = false;

        if (pedido.status !== status) {

            pedido.status = status;
            salvar = true;
        }

        if (status === 4 && !pedido.pontosCreditados) {

            pedido.pontos = Math.floor(pedido.subtotal / 10);

            pedido.pontosCreditados = true;

            salvar = true;
        }

        if (salvar) {

            localStorage.setItem(
                "pedidos",
                JSON.stringify(pedidos)
            );
        }

        if (status !== ultimoStatus) {

            mostrarEtapas(status);

            ultimoStatus = status;
        }

        if (status === 4) {

            document.getElementById("pedido-finalizado").hidden =
                false;

            document.getElementById("pontos-recebidos").textContent =
                "Você ganhou " + pedido.pontos +
                " ponto(s) de fidelidade.";

            clearInterval(intervalo);
        }
    }

    mostrarResumo();

    intervalo = setInterval(atualizarPedido, 1000);

    atualizarPedido();

})();
