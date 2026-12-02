# Plano de Testes - Raízes do Nordeste

## 1. Objetivo

Verificar o funcionamento das funcionalidades do site
Raízes do Nordeste, considerando os fluxos de compra,
navegação, responsividade e privacidade.

## 2. Ambiente de testes

- Navegador: Google Chrome.
- Ambiente: Visual Studio Code e Live Server.
- Dispositivos: computador e celular.
- Dados: fictícios.
- Tipo de teste: manual.

## 3. Testes funcionais positivos

| ID | Teste | Procedimento | Resultado esperado |
|---|---|---|---|
| TP01 | Página inicial | Acessar o site | Carregar corretamente |
| TP02 | Canal de atendimento | Selecionar um canal | Registrar canal escolhido |
| TP03 | Seleção de unidade | Escolher uma unidade | Direcionar para o fluxo de compra |
| TP04 | Login demonstrativo | Realizar acesso | Permitir navegação no cardápio |
| TP05 | Cardápio | Consultar produtos | Exibir produtos da unidade |
| TP06 | Pesquisa | Pesquisar Acarajé em Salvador | Exibir produto correspondente |
| TP07 | Categorias | Selecionar uma categoria | Filtrar produtos |
| TP08 | Carrinho | Adicionar produto | Atualizar carrinho |
| TP09 | Quantidade | Alterar quantidade | Recalcular valores |
| TP10 | Remoção | Remover produto | Atualizar carrinho |
| TP11 | Entrega | Selecionar entrega | Adicionar taxa correspondente |
| TP12 | Retirada | Selecionar retirada | Remover taxa de entrega |
| TP13 | Pagamento aprovado | Simular aprovação | Registrar pedido |
| TP14 | Acompanhamento | Aguardar conclusão | Atualizar etapas automaticamente |
| TP15 | Fidelidade | Concluir pedido | Creditar pontos |
| TP16 | Recompensas | Resgatar com saldo suficiente | Descontar pontos |
| TP17 | Histórico | Consultar resgates | Exibir recompensas resgatadas |
| TP18 | Administração | Acessar painel após compra | Exibir indicadores atualizados |
| TP19 | Estoque | Consultar estoque após compra | Exibir quantidade atualizada |
| TP20 | Persistência | Atualizar a página | Preservar dados locais |

## 4. Testes funcionais negativos

| ID | Teste | Procedimento | Resultado esperado |
|---|---|---|---|
| TN01 | Pesquisa inexistente | Pesquisar produto inexistente | Não exibir produtos correspondentes |
| TN02 | Produto indisponível | Consultar Bode guisado em João Pessoa | Impedir adição ao carrinho |
| TN03 | Limite de estoque | Tentar ultrapassar estoque disponível | Impedir quantidade excessiva |
| TN04 | Pagamento recusado | Selecionar simulação de recusa | Informar recusa e preservar carrinho |
| TN05 | Pontos insuficientes | Tentar resgatar recompensa sem saldo | Impedir resgate |
| TN06 | Consentimento ausente | Confirmar pedido sem aceitar política | Impedir finalização |
| TN07 | Cancelamento do reset | Cancelar exclusão dos dados | Preservar informações |

## 5. Testes de responsividade

| ID | Resolução | Resultado esperado |
|---|---|---|
| TR01 | 360 x 800 | Interface adaptada ao celular |
| TR02 | 768 x 1024 | Interface adaptada ao tablet |
| TR03 | 1366 x 768 | Interface adaptada ao computador |

Verificar a organização dos elementos, legibilidade
dos textos, imagens, menus e botões.

## 6. Testes de privacidade

| ID | Teste | Procedimento | Resultado esperado |
|---|---|---|---|
| TL01 | Política de privacidade | Acessar a página | Exibir informações de privacidade |
| TL02 | Pagamento simulado | Consultar formas de pagamento | Não solicitar dados bancários reais |
| TL03 | Exclusão de dados | Confirmar reset | Restaurar estado inicial |

## 7. Testes de integração

| ID | Teste | Procedimento | Resultado esperado |
|---|---|---|---|
| TI01 | Unidade e cardápio | Alternar entre as unidades | Exibir produtos correspondentes |
| TI02 | Carrinho e checkout | Avançar para pagamento | Preservar produtos e valores |
| TI03 | Pagamento e estoque | Simular pagamento recusado | Preservar estoque |
| TI04 | Pedido e fidelidade | Atualizar página após conclusão | Não duplicar pontos |
| TI05 | Pedido e administração | Consultar painel após compra | Exibir pedido registrado |
| TI06 | Estoque por unidade | Comprar em uma unidade e consultar outra | Preservar estoque da outra unidade |

## 8. Testes de usabilidade

| ID | Teste | Procedimento | Resultado esperado |
|---|---|---|---|
| TU01 | Navegação | Acessar as principais páginas | Encontrar funcionalidades facilmente |
| TU02 | Processo de compra | Realizar um pedido completo | Concluir sem dificuldades |
| TU03 | Mensagens | Simular pagamento recusado | Apresentar mensagem compreensível |

## 9. Registro dos resultados

Os testes foram realizados manualmente no ambiente
local, utilizando as funcionalidades do sistema.

| Categoria | Total | Aprovados | Falhas | Situação |
|---|---|---|---|---|
| Funcionais positivos | 20 | 20 | 0 | Aprovado |
| Funcionais negativos | 7 | 7 | 0 | Aprovado |
| Responsividade | 3 | 3 | 0 | Aprovado |
| Privacidade | 3 | 3 | 0 | Aprovado |
| Integração | 6 | 6 | 0 | Aprovado |
| Usabilidade | 3 | 3 | 0 | Aprovado |
| Total | 42 | 42 | 0 | Aprovado |

### Resultados individuais

| Identificação | Resultado |
|---|---|
| TP01 a TP20 | Aprovados |
| TN01 a TN07 | Aprovados |
| TR01 a TR03 | Aprovados |
| TL01 a TL03 | Aprovados |
| TI01 a TI06 | Aprovados |
| TU01 a TU03 | Aprovados |

### Resultado geral

- Total de testes planejados: 42.
- Total de testes executados: 42.
- Testes aprovados: 42.
- Testes reprovados: 0.
- Testes pendentes: 0.

### Conclusão dos testes

Todos os cenários planejados apresentaram os
resultados esperados durante a execução manual.

Não foram identificadas falhas nos cenários testados.

Os resultados demonstram que o sistema atende
aos comportamentos avaliados dentro do escopo
acadêmico e demonstrativo da trilha Front-end.


## 10. Evidências

As capturas de tela dos principais testes serão
armazenadas na pasta docs/evidencias e utilizadas
na documentação final do projeto.

## 11. Limitações

O sistema possui finalidade acadêmica e utiliza
dados simulados armazenados no navegador.

Não possui autenticação real, backend, banco de
dados remoto ou integração financeira real.