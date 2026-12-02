# Requisitos do Sistema - Raízes do Nordeste

## 1. Objetivo

Desenvolver uma interface web que simule o processo
de pedidos da rede Raízes do Nordeste, facilitando
a interação entre o cliente e as unidades.

O projeto pertence à trilha Front-end e utiliza
HTML, CSS e JavaScript, com dados simulados.

## 2. Requisitos funcionais (RF)

Os requisitos funcionais representam as ações
que o sistema deve permitir.

| ID | Requisito | Prioridade |
|---|---|---|
| RF01 | Permitir cadastro demonstrativo de clientes | Alta |
| RF02 | Permitir login e logout | Alta |
| RF03 | Permitir seleção do canal de atendimento | Alta |
| RF04 | Permitir seleção da unidade | Alta |
| RF05 | Exibir cardápio conforme a unidade selecionada | Alta |
| RF06 | Permitir pesquisa de produtos | Média |
| RF07 | Permitir filtragem por categoria | Média |
| RF08 | Informar disponibilidade dos produtos | Alta |
| RF09 | Permitir adicionar produtos ao carrinho | Alta |
| RF10 | Permitir alterar e remover itens do carrinho | Alta |
| RF11 | Calcular subtotal e valor total do pedido | Alta |
| RF12 | Permitir escolha entre entrega e retirada | Alta |
| RF13 | Calcular taxa de entrega conforme a unidade | Alta |
| RF14 | Permitir seleção da forma de pagamento | Alta |
| RF15 | Simular aprovação e recusa de pagamento | Alta |
| RF16 | Permitir acompanhamento do pedido | Alta |
| RF17 | Creditar pontos após conclusão do pedido | Alta |
| RF18 | Permitir resgate de recompensas | Alta |
| RF19 | Exibir histórico de pedidos e resgates | Média |
| RF20 | Atualizar estoque após pagamento aprovado | Alta |
| RF21 | Exibir indicadores administrativos | Média |
| RF22 | Permitir consulta de estoque por unidade | Média |
| RF23 | Disponibilizar política de privacidade | Alta |
| RF24 | Solicitar aceite da política no checkout | Alta |
| RF25 | Permitir exclusão dos dados da demonstração | Média |

## 3. Requisitos não funcionais (RNF)

Os requisitos não funcionais representam as
características de qualidade esperadas do sistema.

| ID | Requisito | Prioridade |
|---|---|---|
| RNF01 | Possuir interface responsiva | Alta |
| RNF02 | Apresentar navegação simples e intuitiva | Alta |
| RNF03 | Manter consistência visual entre as páginas | Média |
| RNF04 | Funcionar em navegadores modernos | Alta |
| RNF05 | Armazenar os dados demonstrativos localmente | Alta |
| RNF06 | Apresentar mensagens de erro compreensíveis | Alta |
| RNF07 | Manter o código organizado e legível | Média |
| RNF08 | Evitar a solicitação de dados bancários reais | Alta |
| RNF09 | Apresentar informações sobre privacidade | Alta |
| RNF10 | Possuir acesso público pela internet | Alta |
| RNF11 | Manter desempenho adequado à navegação | Média |
| RNF12 | Possuir textos legíveis e controles acessíveis | Alta |
| RNF13 | Priorizar a experiência em dispositivos móveis | Alta |

## 4. Usuários do sistema

### Cliente

Responsável por consultar o cardápio, realizar pedidos,
acompanhar o recebimento e utilizar o programa de
fidelidade.

### Administrador

Responsável por consultar informações de vendas,
estoque, histórico e indicadores das unidades.

No protótipo, o painel administrativo é demonstrativo
e não possui controle real de permissões.

## 5. Escopo da implementação

O projeto contempla três unidades fictícias:

- Salvador - Rio Vermelho.
- João Pessoa - Manaíra.
- Recife - Parnamirim.

As funcionalidades são executadas no navegador,
utilizando JavaScript e armazenamento local.

## 6. Limitações do projeto

Por se tratar de uma implementação Front-end
demonstrativa, não estão incluídos:

- Backend e banco de dados remoto.
- Autenticação real de usuários.
- Processamento financeiro real.
- Comunicação real entre unidades.
- Rastreamento real de entregadores.
- Sincronização de dados entre dispositivos.
- Aplicativo móvel nativo.
- Controle real de permissões administrativas.

## 7. Requisitos para uma evolução futura

Em uma eventual versão destinada ao uso comercial,
seria necessário considerar:

- Autenticação e autorização de usuários.
- Integração com serviços externos de pagamento.
- Banco de dados centralizado.
- Sincronização de estoque entre canais.
- Auditoria de operações administrativas.
- Segurança e proteção de dados pessoais.
- Escalabilidade e alta disponibilidade.
- Tratamento de falhas de comunicação.
- Campanhas e descontos personalizados.

Esses requisitos foram considerados na análise
do negócio, mas não fazem parte da implementação
demonstrativa atual.

## 8. Considerações finais

Os requisitos foram definidos considerando o estudo
de caso Raízes do Nordeste e o escopo da trilha
Front-end.

A validação será realizada conforme os cenários
descritos no plano de testes.