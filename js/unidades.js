const listaUnidades = document.getElementById("lista-unidades");

function mostrarUnidades() {

    for (let i = 0; i < unidades.length; i++) {

        const unidade = unidades[i];

        listaUnidades.innerHTML += `
            <article class="card-unidade">

                <img src="../assets/img/unidades/${unidade.imagem}"
                     alt="${unidade.nome}">

                <div class="card-unidade-conteudo">

                    <h2>${unidade.nome} - ${unidade.estado}</h2>

                    <p class="bairro-unidade">${unidade.bairro}</p>

                    <div class="informacoes-unidade">
                        <p><strong>Endereço:</strong> ${unidade.endereco}</p>
                        <p><strong>Horário:</strong> ${unidade.horario}</p>
                        <p><strong>Entrega:</strong> ${unidade.tempoEntrega}</p>
                        <p><strong>Retirada:</strong> ${unidade.tempoRetirada}</p>
                    </div>

                    <button class="botao-selecionar"
                            onclick="selecionarUnidade('${unidade.id}')">
                        Selecionar unidade
                    </button>

                </div>

            </article>
        `;
    }
}

function selecionarUnidade(id) {

    const unidadeAnterior = localStorage.getItem("unidadeSelecionada");

    if (unidadeAnterior && unidadeAnterior !== id) {

        const carrinho = JSON.parse(localStorage.getItem("carrinho") || "[]");

        if (carrinho.length > 0) {

            const confirmar = confirm(
                "Ao trocar de unidade, seu carrinho será esvaziado. Deseja continuar?"
            );

            if (!confirmar) {
                return;
            }

            localStorage.removeItem("carrinho");
        }
    }

    localStorage.setItem("unidadeSelecionada", id);

    window.location.href = "cardapio.html";
}

mostrarUnidades();

// Seleção do canal de atendimento

const botoesCanal = document.querySelectorAll(".canal");

let canalSelecionado = localStorage.getItem("canalAtendimento") || "Web";

localStorage.setItem("canalAtendimento", canalSelecionado);

botoesCanal.forEach(function (botao) {

    botao.classList.toggle(
        "ativo",
        botao.dataset.canal === canalSelecionado
    );

    botao.addEventListener("click", function () {

        canalSelecionado = botao.dataset.canal;

        localStorage.setItem(
            "canalAtendimento",
            canalSelecionado
        );

        botoesCanal.forEach(function (item) {
            item.classList.remove("ativo");
        });

        botao.classList.add("ativo");

    });

});