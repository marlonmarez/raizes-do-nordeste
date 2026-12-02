const recompensas = [
    { id: 1, nome: "Café coado", pontos: 5 },
    { id: 2, nome: "Suco de caju", pontos: 10 },
    { id: 3, nome: "Bolo de macaxeira", pontos: 15 }
];

function pontosUtilizados() {

    const resgates = JSON.parse(
        localStorage.getItem("resgates") || "[]"
    );

    let total = 0;

    for (let i = 0; i < resgates.length; i++) {
        total += resgates[i].pontos;
    }

    return total;
}

let ultimoSaldoExibido = null;

function mostrarRecompensas(saldo) {

    // Evita recriar os botões a cada segundo quando o saldo não mudou.
    if (ultimoSaldoExibido === saldo) return;
    ultimoSaldoExibido = saldo;

    const lista = document.getElementById("lista-recompensas");

    lista.innerHTML = "";

    recompensas.forEach(function (recompensa) {

        lista.innerHTML += `
            <article class="card-recompensa">

                <h3>${recompensa.nome}</h3>

                <p>${recompensa.pontos} pontos</p>

                <button class="botao"
                    onclick="resgatarRecompensa(${recompensa.id})"
                    ${saldo < recompensa.pontos ? "disabled" : ""}>

                    ${saldo < recompensa.pontos
                        ? "Pontos insuficientes"
                        : "Resgatar"}

                </button>

            </article>
        `;

    });
}

function resgatarRecompensa(id) {

    const recompensa = recompensas.find(
        item => item.id === id
    );

    if (!recompensa) {
        return;
    }

    const pedidos = JSON.parse(
        localStorage.getItem("pedidos") || "[]"
    );

    let saldo = 0;

    pedidos.forEach(function (pedido) {

        if (pedido.pontosCreditados) {
            saldo += pedido.pontos || 0;
        }

    });

    saldo -= pontosUtilizados();

    if (saldo < recompensa.pontos) {
        return;
    }

    if (!confirm("Deseja resgatar " + recompensa.nome + "?")) {
        return;
    }

    const resgates = JSON.parse(
        localStorage.getItem("resgates") || "[]"
    );

    resgates.push({
        nome: recompensa.nome,
        pontos: recompensa.pontos,
        data: Date.now()
    });

    localStorage.setItem(
        "resgates",
        JSON.stringify(resgates)
    );

    document.getElementById("mensagem-resgate").textContent =
        "Recompensa resgatada com sucesso!";

    document.getElementById("saldo-pontos").textContent =
        saldo - recompensa.pontos;

    mostrarRecompensas(saldo - recompensa.pontos);
    mostrarResgates();
}


(function () {

    function formatarPreco(valor) {

        return valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    function atualizarPedidos() {

        const pedidos = JSON.parse(
            localStorage.getItem("pedidos") || "[]"
        );

        let alterado = false;

        for (let i = 0; i < pedidos.length; i++) {

            const pedido = pedidos[i];

            if (pedido.pagamentoAprovado !== true) continue;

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

            if (pedido.status !== status) {

                pedido.status = status;
                alterado = true;
            }

            if (pedido.status === 4 &&
                !pedido.pontosCreditados) {

                pedido.pontos = Math.floor(
                    pedido.subtotal / 10
                );

                pedido.pontosCreditados = true;

                alterado = true;
            }
        }

        if (alterado) {

            localStorage.setItem(
                "pedidos",
                JSON.stringify(pedidos)
            );
        }

        return pedidos;
    }

    function mostrarFidelidade() {

        const pedidos = atualizarPedidos();

        let pontos = 0;
        let totalGasto = 0;
        let totalPedidos = 0;

        const lista = document.getElementById(
            "lista-historico"
        );

        lista.innerHTML = "";

        for (let i = pedidos.length - 1; i >= 0; i--) {

            const pedido = pedidos[i];

            const concluido = pedido.status === 4;

            if (concluido) {

                totalPedidos++;

                totalGasto += pedido.subtotal;

                pontos += pedido.pontos || 0;
            }

            const data = new Date(
                pedido.criadoEm
            ).toLocaleString("pt-BR");

            lista.innerHTML += `
                <article class="item-historico">

                    <div class="historico-info">

                        <h3>${pedido.id}</h3>

                        <p>${pedido.nomeUnidade}</p>

                        <small>${data}</small>

                    </div>

                    <div class="historico-valor">

                        <strong>
                            ${formatarPreco(pedido.total)}
                        </strong>

                        <small class="${concluido
                            ? "historico-concluido"
                            : "historico-pendente"}">

                            ${concluido
                                ? "Concluído"
                                : "Em andamento"}

                        </small>

                    </div>

                    <div class="historico-pontos">

                        <strong>
                            ${concluido
                                ? "+" + pedido.pontos
                                : "—"}
                        </strong>

                        <small>pontos</small>

                    </div>

                </article>
            `;
        }

        // O saldo disponível não é igual ao total de pontos conquistados.
        const saldo = Math.max(0, pontos - pontosUtilizados());

        document.getElementById("saldo-pontos").textContent =
            saldo;

        mostrarRecompensas(saldo);

        document.getElementById("total-pontos").textContent =
            pontos;

        document.getElementById("total-pedidos").textContent =
            totalPedidos;

        document.getElementById("total-gasto").textContent =
            formatarPreco(totalGasto);

        document.getElementById("historico-vazio").hidden =
            pedidos.length !== 0;
    }

    mostrarFidelidade();

    setInterval(mostrarFidelidade, 1000);

})();

function mostrarResgates() {

    const resgates = JSON.parse(
        localStorage.getItem("resgates") || "[]"
    );

    const lista = document.getElementById("historico-resgates");

    lista.innerHTML = "";

    if (resgates.length === 0) {

        lista.textContent = "Nenhuma recompensa resgatada.";
        return;

    }

    for (let i = resgates.length - 1; i >= 0; i--) {

        const resgate = resgates[i];

        lista.innerHTML += `
            <article class="item-historico">

                <div class="historico-info">
                    <strong>${resgate.nome}</strong>
                    <small>
                        ${new Date(resgate.data).toLocaleString("pt-BR")}
                    </small>
                </div>

                <div>Resgatado</div>

                <div class="historico-pontos">
                    <strong style="color: #b54b3b;">
                        -${resgate.pontos}
                    </strong>
                    <small>pontos</small>
                </div>

            </article>
        `;
    }
}

mostrarResgates();