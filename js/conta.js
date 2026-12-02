
(function () {

    const clienteDemo = {
        id: "cliente-demo",
        nome: "João Silva",
        email: "cliente@exemplo.com",
        telefone: "(00) 90000-0000"
    };

    const formCadastro = document.getElementById("form-cadastro");
    const formLogin = document.getElementById("form-login");
    const paginaPerfil = document.getElementById("pagina-perfil");

    function entrarNaConta() {

        localStorage.setItem(
            "cliente",
            JSON.stringify(clienteDemo)
        );

        localStorage.setItem("clienteLogado", "true");

        // Volta à etapa em que o cliente estava antes de entrar na conta.
        const destino = sessionStorage.getItem("retornoLogin");

        sessionStorage.removeItem("retornoLogin");

        if (destino === "cardapio.html") {

            window.location.replace("cardapio.html");

        } else if (destino === "checkout.html") {

            window.location.replace("checkout.html");

        } else {

            window.location.replace("conta.html");
        }
        
    }

    // Cadastro demonstrativo

    if (formCadastro) {

        formCadastro.addEventListener("submit", function (evento) {

            evento.preventDefault();

            const aceite = document.getElementById(
                "aceite-cadastro"
            ).checked;

            if (!aceite) {
                return;
            }

            localStorage.setItem(
                "consentimentoCadastro",
                "true"
            );

            entrarNaConta();

        });
    }

    // Login demonstrativo

    if (formLogin) {

        formLogin.addEventListener("submit", function (evento) {

            evento.preventDefault();

            const email = document.getElementById("email").value;
            const senha = document.getElementById("senha").value;

            if (email === clienteDemo.email && senha === "123456") {

                entrarNaConta();

            } else {

                document.getElementById("erro-login").hidden = false;
            }

        });
    }

    // Área do cliente

    if (paginaPerfil) {

        const logado = localStorage.getItem("clienteLogado");

        const cliente = JSON.parse(
            localStorage.getItem("cliente") || "null"
        );

        if (logado !== "true" || !cliente) {

            window.location.replace("login.html");

            return;
        }

        document.getElementById("nome-perfil").textContent =
            cliente.nome;

        document.getElementById("perfil-nome").textContent =
            cliente.nome;

        document.getElementById("perfil-email").textContent =
            cliente.email;

        document.getElementById("perfil-telefone").textContent =
            cliente.telefone;

        paginaPerfil.hidden = false;

        document.getElementById("sair-conta").addEventListener(
            "click",
            function () {

                localStorage.removeItem("clienteLogado");

                window.location.href = "login.html";
            }
        );
    }

    // Contador do carrinho

    const contador = document.getElementById("contador-carrinho");

    if (contador) {

        const carrinho = JSON.parse(
            localStorage.getItem("carrinho") || "[]"
        );

        let quantidade = 0;

        for (let i = 0; i < carrinho.length; i++) {

            quantidade += carrinho[i].quantidade;
        }

        contador.textContent = quantidade;
    }

})();
