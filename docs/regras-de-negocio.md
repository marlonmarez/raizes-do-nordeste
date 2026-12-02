# Regras de Negócio - Raízes do Nordeste

## 1. Objetivo

Documentar as regras que orientam o funcionamento
do sistema, mantendo a coerência entre as necessidades
da empresa e as funcionalidades desenvolvidas.

## 2. Cadastro e acesso

| ID | Regra |
|---|---|
| RN01 | O cliente deve estar conectado para acessar o cardápio e finalizar pedidos. |
| RN02 | O cadastro e a autenticação possuem finalidade demonstrativa. |
| RN03 | A sessão do cliente é mantida no navegador até o logout ou exclusão dos dados. |

## 3. Unidades e canais de atendimento

| ID | Regra |
|---|---|
| RN04 | O cliente deve selecionar uma unidade antes de realizar um pedido. |
| RN05 | Cada unidade possui seu próprio cardápio e estoque. |
| RN06 | Alguns produtos são exclusivos de determinadas unidades. |
| RN07 | O pedido deve estar associado à unidade selecionada. |
| RN08 | Os canais Web, App e Totem são representados na mesma interface demonstrativa. |

## 4. Produtos e estoque

| ID | Regra |
|---|---|
| RN09 | Produtos sem estoque não podem ser adicionados ao carrinho. |
| RN10 | A quantidade solicitada não pode ultrapassar o estoque disponível. |
| RN11 | O estoque deve ser reduzido somente após a aprovação do pagamento. |
| RN12 | O estoque de uma unidade não deve interferir no estoque das demais. |
| RN13 | O estoque disponível não pode apresentar valores negativos. |

## 5. Carrinho e pedidos

| ID | Regra |
|---|---|
| RN14 | O carrinho deve possuir pelo menos um produto para finalizar a compra. |
| RN15 | O subtotal corresponde à soma dos preços multiplicados pelas quantidades. |
| RN16 | O cliente pode escolher entre entrega e retirada. |
| RN17 | A taxa de entrega varia conforme a unidade selecionada. |
| RN18 | Pedidos para retirada não possuem taxa de entrega. |
| RN19 | Pedidos para entrega exigem o preenchimento do endereço. |
| RN20 | Cada pedido aprovado deve possuir uma identificação própria. |

## 6. Pagamentos

| ID | Regra |
|---|---|
| RN21 | As formas de pagamento disponíveis são Pix, cartão e dinheiro. |
| RN22 | Todos os pagamentos são simulados. |
| RN23 | Um pagamento recusado não deve gerar um pedido confirmado. |
| RN24 | Em caso de recusa, os produtos devem permanecer no carrinho. |
| RN25 | Após a aprovação, o pedido deve ser registrado e o carrinho esvaziado. |
| RN26 | Nenhuma cobrança financeira real deve ser realizada. |

## 7. Acompanhamento do pedido

O andamento do pedido é representado por uma
simulação automática de tempo.

| Etapa | Tempo aproximado |
|---|---|
| Pagamento aprovado | Imediatamente |
| Em preparação | Após 5 segundos |
| Saiu para entrega ou pronto para retirada | Após 10 segundos |
| Pedido concluído | Após 15 segundos |

| ID | Regra |
|---|---|
| RN27 | O acompanhamento deve iniciar após a aprovação do pagamento. |
| RN28 | O status deve avançar conforme o tempo da simulação. |
| RN29 | O andamento deve considerar a modalidade de recebimento escolhida. |
| RN30 | A atualização da página não deve reiniciar o andamento do pedido. |

## 8. Programa de fidelidade

| ID | Regra |
|---|---|
| RN31 | O cliente recebe um ponto a cada R$ 10,00 em produtos. |
| RN32 | A taxa de entrega não participa do cálculo dos pontos. |
| RN33 | Os pontos são creditados somente após a conclusão do pedido. |
| RN34 | Cada pedido pode gerar pontos apenas uma vez. |
| RN35 | O cliente precisa possuir saldo suficiente para resgatar uma recompensa. |
| RN36 | Os pontos utilizados devem ser descontados do saldo disponível. |
| RN37 | Os resgates devem ser registrados no histórico. |

### Recompensas disponíveis

| Recompensa | Pontos necessários |
|---|---|
| Café coado | 5 pontos |
| Suco de caju | 10 pontos |
| Bolo de macaxeira | 15 pontos |

Os resgates possuem finalidade demonstrativa e não
representam a entrega real de produtos.

## 9. Administração

| ID | Regra |
|---|---|
| RN38 | O painel deve apresentar indicadores dos pedidos aprovados. |
| RN39 | As vendas devem ser identificadas por unidade e canal. |
| RN40 | O faturamento demonstrativo considera o valor total dos pedidos aprovados. |
| RN41 | O ticket médio corresponde ao faturamento dividido pela quantidade de pedidos aprovados. |
| RN42 | O painel deve permitir consultar o estoque de cada unidade. |

## 10. Privacidade e armazenamento

| ID | Regra |
|---|---|
| RN43 | A política de privacidade deve estar disponível para consulta. |
| RN44 | O cliente deve aceitar a política antes de finalizar o pedido. |
| RN45 | O sistema deve utilizar dados fictícios para demonstração. |
| RN46 | Os dados persistentes devem permanecer no armazenamento local do navegador. |
| RN47 | A exclusão dos dados deve exigir confirmação do usuário. |
| RN48 | O reset deve restaurar o estado inicial da demonstração. |
| RN49 | O sistema não deve solicitar informações bancárias reais. |

## 11. Limitações

As regras apresentadas pertencem ao escopo
demonstrativo da trilha Front-end.

Em uma aplicação comercial, seria necessário
implementar autenticação segura, controle de
permissões, integração financeira, banco de dados,
sincronização entre unidades e mecanismos adicionais
de proteção de dados.

## 12. Considerações finais

As regras de negócio orientam os fluxos, as validações
e o comportamento das interfaces do projeto.

Sua validação será realizada conforme os cenários
definidos no plano de testes.