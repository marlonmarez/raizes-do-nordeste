// Menu para celulares

const botaoMenu = document.getElementById("botao-menu") ||
    document.getElementById("menu-mobile");
const menu = document.getElementById("menu");

if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", function () {
        menu.classList.toggle("aberto");

        botaoMenu.setAttribute(
            "aria-expanded",
            menu.classList.contains("aberto")
        );
    });
}


// Contador do carrinho

function atualizarContador() {
    const carrinho = JSON.parse(
        localStorage.getItem("carrinho") || "[]"
    );

    let quantidade = 0;

    for (let i = 0; i < carrinho.length; i++) {
        quantidade += carrinho[i].quantidade;
    }

    const contador = document.getElementById("quantidade-carrinho") ||
        document.getElementById("contador-carrinho");

    if (contador) {
        contador.textContent = quantidade;
    }
}

atualizarContador();


// Carrossel da página inicial

const banners = [
    {
        imagem: "banner-salvador.png",
        legenda: "SABORES DA BAHIA",
        titulo: "O verdadeiro sabor do Nordeste",
        descricao: "Experimente o tradicional acarajé baiano e descubra os sabores da nossa terra."
    },
    {
        imagem: "banner-joao-pessoa.png",
        legenda: "SABORES DA PARAÍBA",
        titulo: "Tradição em cada prato",
        descricao: "Conheça o sabor do rubacão paraibano, preparado com ingredientes regionais."
    },
    {
        imagem: "banner-recife.png",
        legenda: "SABORES DE PERNAMBUCO",
        titulo: "Comida que lembra casa",
        descricao: "Saboreie nosso escondidinho de charque, uma receita cheia de tradição."
    }
];

let bannerAtual = 0;

const banner = document.getElementById("banner");
const indicadores = document.querySelectorAll(".indicador");


function mostrarBanner() {

    const destaque = banners[bannerAtual];

    const carrossel = document.getElementById("carrossel-imagens");

    carrossel.style.transform =
        "translateX(-" + (bannerAtual * 100) + "%)";

    document.getElementById("banner-legenda").textContent =
        destaque.legenda;

    document.getElementById("banner-titulo").textContent =
        destaque.titulo;

    document.getElementById("banner-descricao").textContent =
        destaque.descricao;

    for (let i = 0; i < indicadores.length; i++) {
        indicadores[i].classList.remove("selecionado");
    }

    indicadores[bannerAtual].classList.add("selecionado");
}

function proximoBanner() {
    bannerAtual++;

    if (bannerAtual >= banners.length) {
        bannerAtual = 0;
    }

    mostrarBanner();
}

function bannerAnterior() {
    bannerAtual--;

    if (bannerAtual < 0) {
        bannerAtual = banners.length - 1;
    }

    mostrarBanner();
}

if (banner) {

    document.getElementById("proximo").addEventListener(
        "click", proximoBanner
    );

    document.getElementById("anterior").addEventListener(
        "click", bannerAnterior
    );

    for (let i = 0; i < indicadores.length; i++) {
        indicadores[i].addEventListener("click", function () {
            bannerAtual = i;
            mostrarBanner();
        });
    }

    mostrarBanner();

    setInterval(proximoBanner, 6000);
}