const pedidosAdmin = JSON.parse(
    localStorage.getItem("pedidos") || "[]"
).filter(function (pedido) {
    return pedido.pagamentoAprovado === true;
});

function formatarPreco(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}

function mostrarIndicadores() {

    let faturamento = 0;

    pedidosAdmin.forEach(function (pedido) {
        faturamento += pedido.total;
    });

    const ticket = pedidosAdmin.length > 0
        ? faturamento / pedidosAdmin.length
        : 0;

    document.getElementById("admin-pedidos").textContent =
        pedidosAdmin.length;

    document.getElementById("admin-faturamento").textContent =
        formatarPreco(faturamento);

    document.getElementById("admin-ticket").textContent =
        formatarPreco(ticket);
}

function mostrarUnidades() {

    const lista = document.getElementById("admin-unidades");

    lista.innerHTML = "";

    unidades.forEach(function (unidade) {

        let quantidade = 0;
        let faturamento = 0;

        pedidosAdmin.forEach(function (pedido) {

            if (pedido.unidade === unidade.id) {

                quantidade++;
                faturamento += pedido.total;

            }

        });

        lista.innerHTML += `
            <div class="linha-admin">
                <strong>${unidade.nome}</strong>
                <span>${quantidade} pedidos</span>
                <strong>${formatarPreco(faturamento)}</strong>
            </div>
        `;

    });
}

function mostrarCanais() {

    const canais = ["Web", "App", "Totem", "Não informado"];

    const lista = document.getElementById("admin-canais");

    lista.innerHTML = "";

    canais.forEach(function (canal) {

        const quantidade = pedidosAdmin.filter(function (pedido) {

            return (pedido.canal || "Não informado") === canal;

        }).length;

        lista.innerHTML += `
            <div class="linha-admin">
                <strong>${canal}</strong>
                <span>${quantidade} pedidos</span>
            </div>
        `;

    });
}

function mostrarEstoque() {

    const unidadeId = document.getElementById("admin-unidade").value;

    const lista = document.getElementById("admin-estoque");

    lista.innerHTML = "";

    produtos.forEach(function (produto) {

        if (produto.unidade !== "todas" &&
            produto.unidade !== unidadeId) {
            return;
        }

        const estoque = estoqueDisponivel(produto, unidadeId);

        lista.innerHTML += `
            <div class="linha-admin">

                <strong>${produto.nome}</strong>

                <span>${estoque} unidades</span>

                <span class="${estoque === 0
                    ? "estoque-indisponivel"
                    : "estoque-disponivel"}">

                    ${estoque === 0
                        ? "Indisponível"
                        : "Disponível"}

                </span>

            </div>
        `;

    });
}

function mostrarHistorico() {

    const lista = document.getElementById("admin-historico");

    lista.innerHTML = "";

    if (pedidosAdmin.length === 0) {

        lista.textContent = "Nenhum pedido registrado.";
        return;

    }

    for (let i = pedidosAdmin.length - 1; i >= 0; i--) {

        const pedido = pedidosAdmin[i];

        lista.innerHTML += `
            <div class="linha-admin">

                <div>
                    <strong>${pedido.id}</strong>
                    <small>${pedido.nomeUnidade}</small>
                    <small>
                        ${new Date(pedido.criadoEm).toLocaleString("pt-BR")}
                    </small>
                </div>

                <div>
                    <span>${pedido.pagamento}</span>
                    <small>${pedido.canal || "Não informado"}</small>
                </div>

                <strong>${formatarPreco(pedido.total)}</strong>

            </div>
        `;

    }
}

document.getElementById("admin-unidade")
    .addEventListener("change", mostrarEstoque);

mostrarIndicadores();
mostrarUnidades();
mostrarCanais();
mostrarEstoque();
mostrarHistorico();

// Reinicia os dados da demonstração

function resetarDados() {

    const confirmar = confirm(
        "Deseja apagar todos os dados da demonstração? " +
        "Esta ação não poderá ser desfeita."
    );

    if (!confirmar) {
        return;
    }

    // Limpa apenas as chaves deste projeto, sem afetar outros sites.
    const chaves = ["cliente", "clienteLogado", "consentimentoCadastro",
        "unidadeSelecionada", "canalAtendimento", "carrinho",
        "pedidos", "pedidoAtual", "resgates", "tentativasPagamento"];

    chaves.forEach(function (chave) {
        localStorage.removeItem(chave);
    });
    sessionStorage.removeItem("retornoLogin");

    alert("Dados resetados com sucesso!");

    window.location.replace("../index.html");
}