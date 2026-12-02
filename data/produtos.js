const produtos = [

    // Pratos principais

    {
        id: 1,
        nome: "Baião de dois",
        descricao: "Arroz, feijão, carne de sol e queijo coalho.",
        preco: 24.90,
        categoria: "principais",
        unidade: "todas",
        imagem: "baiao-de-dois.png",
        estoque: 20
    },
    {
        id: 2,
        nome: "Carne de sol com macaxeira",
        descricao: "Carne de sol acebolada com macaxeira cozida.",
        preco: 29.90,
        categoria: "principais",
        unidade: "todas",
        imagem: "carne-sol-macaxeira.png",
        estoque: 15
    },
    {
        id: 3,
        nome: "Galinha caipira com pirão",
        descricao: "Galinha caipira ao molho acompanhada de pirão.",
        preco: 32.90,
        categoria: "principais",
        unidade: "todas",
        imagem: "galinha-caipira.png",
        estoque: 12
    },

    // Especialidades de Salvador

    {
        id: 4,
        nome: "Acarajé",
        descricao: "Bolinho de feijão-fradinho com vatapá e camarão.",
        preco: 18.90,
        categoria: "regionais",
        unidade: "salvador",
        imagem: "acaraje.png",
        estoque: 20
    },
    {
        id: 5,
        nome: "Abará",
        descricao: "Massa de feijão-fradinho cozida na folha de bananeira.",
        preco: 16.90,
        categoria: "regionais",
        unidade: "salvador",
        imagem: "abara.png",
        estoque: 15
    },
    {
        id: 6,
        nome: "Moqueca baiana",
        descricao: "Peixe preparado com leite de coco, dendê e temperos.",
        preco: 39.90,
        categoria: "regionais",
        unidade: "salvador",
        imagem: "moqueca-baiana.png",
        estoque: 10
    },

    // Especialidades de João Pessoa

    {
        id: 7,
        nome: "Rubacão",
        descricao: "Arroz cremoso com feijão, carne de sol e queijo coalho.",
        preco: 26.90,
        categoria: "regionais",
        unidade: "joao-pessoa",
        imagem: "rubacao.png",
        estoque: 20
    },
    {
        id: 8,
        nome: "Buchada de bode",
        descricao: "Buchada tradicional com farofa e vinagrete.",
        preco: 32.90,
        categoria: "regionais",
        unidade: "joao-pessoa",
        imagem: "buchada-de-bode.png",
        estoque: 10
    },
    {
        id: 9,
        nome: "Bode guisado",
        descricao: "Carne de bode cozida com molho e temperos regionais.",
        preco: 34.90,
        categoria: "regionais",
        unidade: "joao-pessoa",
        imagem: "bode-guisado.png",
        estoque: 0
    },

    // Especialidades de Recife

    {
        id: 10,
        nome: "Escondidinho de charque",
        descricao: "Purê de macaxeira recheado com charque e queijo gratinado.",
        preco: 27.90,
        categoria: "regionais",
        unidade: "recife",
        imagem: "escondidinho.png",
        estoque: 20
    },
    {
        id: 11,
        nome: "Arrumadinho",
        descricao: "Feijão-verde, carne de sol, farofa e vinagrete.",
        preco: 24.90,
        categoria: "regionais",
        unidade: "recife",
        imagem: "arrumadinho.png",
        estoque: 15
    },
    {
        id: 12,
        nome: "Sarapatel",
        descricao: "Miúdos preparados com molho e temperos tradicionais.",
        preco: 29.90,
        categoria: "regionais",
        unidade: "recife",
        imagem: "sarapatel.png",
        estoque: 10
    },

    // Café da manhã e lanches

    {
        id: 13,
        nome: "Tapioca de queijo coalho",
        descricao: "Tapioca recheada com queijo coalho.",
        preco: 12.90,
        categoria: "lanches",
        unidade: "todas",
        imagem: "tapioca-queijo.png",
        estoque: 30
    },
    {
        id: 14,
        nome: "Tapioca de frango",
        descricao: "Tapioca recheada com frango desfiado e temperado.",
        preco: 15.90,
        categoria: "lanches",
        unidade: "todas",
        imagem: "tapioca-frango.png",
        estoque: 25
    },
    {
        id: 15,
        nome: "Cuscuz com ovo e queijo",
        descricao: "Cuscuz de milho com ovo e queijo coalho.",
        preco: 14.90,
        categoria: "lanches",
        unidade: "todas",
        imagem: "cuscuz-ovo.png",
        estoque: 25
    },
    {
        id: 16,
        nome: "Cuscuz com carne de sol",
        descricao: "Cuscuz nordestino com carne de sol desfiada.",
        preco: 19.90,
        categoria: "lanches",
        unidade: "todas",
        imagem: "cuscuz-carne-sol.png",
        estoque: 20
    },
    {
        id: 17,
        nome: "Café da manhã nordestino",
        descricao: "Cuscuz, macaxeira, ovos, queijo coalho e café.",
        preco: 29.90,
        categoria: "lanches",
        unidade: "todas",
        imagem: "cafe-da-manha.png",
        estoque: 15
    },

    // Sobremesas

    {
        id: 18,
        nome: "Bolo de macaxeira",
        descricao: "Fatia de bolo caseiro de macaxeira.",
        preco: 8.90,
        categoria: "sobremesas",
        unidade: "todas",
        imagem: "bolo-macaxeira.png",
        estoque: 20
    },
    {
        id: 19,
        nome: "Cocada",
        descricao: "Doce tradicional preparado com coco ralado.",
        preco: 7.90,
        categoria: "sobremesas",
        unidade: "salvador",
        imagem: "cocada.png",
        estoque: 20
    },
    {
        id: 20,
        nome: "Cartola",
        descricao: "Banana frita com queijo, açúcar e canela.",
        preco: 12.90,
        categoria: "sobremesas",
        unidade: "joao-pessoa",
        imagem: "cartola.png",
        estoque: 15
    },
    {
        id: 21,
        nome: "Bolo de rolo",
        descricao: "Fatia de bolo pernambucano recheado com goiabada.",
        preco: 9.90,
        categoria: "sobremesas",
        unidade: "recife",
        imagem: "bolo-de-rolo.png",
        estoque: 20
    },

    // Bebidas

    {
        id: 22,
        nome: "Suco de cajá",
        descricao: "Suco regional de cajá servido gelado.",
        preco: 7.90,
        categoria: "bebidas",
        unidade: "todas",
        imagem: "suco-caja.png",
        estoque: 30
    },
    {
        id: 23,
        nome: "Suco de caju",
        descricao: "Suco de caju servido gelado.",
        preco: 7.90,
        categoria: "bebidas",
        unidade: "todas",
        imagem: "suco-caju.png",
        estoque: 30
    },
    {
        id: 24,
        nome: "Café coado",
        descricao: "Café tradicional passado na hora.",
        preco: 4.90,
        categoria: "bebidas",
        unidade: "todas",
        imagem: "cafe-coado.png",
        estoque: 40
    }
];

// Calcula o estoque por unidade usando os pedidos aprovados,
// sem precisar manter uma segunda lista de estoque.

function estoqueDisponivel(produto, unidadeId) {

    let estoque = produto.estoque;

    const pedidos = JSON.parse(
        localStorage.getItem("pedidos") || "[]"
    );

    for (let i = 0; i < pedidos.length; i++) {

        const pedido = pedidos[i];

        if (pedido.unidade !== unidadeId ||
            pedido.pagamentoAprovado !== true) {
            continue;
        }

        for (let j = 0; j < pedido.itens.length; j++) {

            const item = pedido.itens[j];

            if (item.id === produto.id) {

                estoque -= item.quantidade;

            }
        }
    }

    return Math.max(0, estoque);
}