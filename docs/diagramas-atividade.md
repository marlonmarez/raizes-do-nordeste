# Diagramas de Atividade - Raízes do Nordeste

## 1. Casos de uso

O sistema possui funcionalidades destinadas aos clientes
e à administração da rede de restaurantes.

```mermaid
flowchart LR
    C[Cliente]
    A[Administrador]

    subgraph Sistema Raízes do Nordeste
        U1([Selecionar unidade])
        U2([Realizar cadastro e login])
        U3([Consultar cardápio])
        U4([Gerenciar carrinho])
        U5([Realizar pedido])
        U6([Acompanhar pedido])
        U7([Consultar pontos])
        U8([Resgatar recompensas])
        U9([Consultar vendas])
        U10([Consultar estoque])
        U11([Consultar histórico])
        U12([Resetar demonstração])
    end

    C --> U1
    C --> U2
    C --> U3
    C --> U4
    C --> U5
    C --> U6
    C --> U7
    C --> U8

    A --> U9
    A --> U10
    A --> U11
    A --> U12
```

## 2. Jornada do usuário

```mermaid
flowchart TD
    A[Acessar página inicial]
    A --> B[Selecionar canal e unidade]
    B --> C{Cliente conectado?}
    C -->|Não| D[Cadastro ou login]
    C -->|Sim| E[Consultar cardápio]
    D --> E
    E --> F[Escolher produtos]
    F --> G[Consultar carrinho]
    G --> H[Finalizar pedido]
    H --> I[Pagamento simulado]
    I --> J{Pagamento aprovado?}
    J -->|Não| H
    J -->|Sim| K[Acompanhar pedido]
    K --> L[Pedido concluído]
    L --> M[Receber pontos]
    M --> N[Consultar fidelidade]
```

## 3. Fluxograma de realização do pedido

```mermaid
flowchart TD
    A[Consultar cardápio]
    A --> B[Selecionar produto]
    B --> C{Produto disponível?}
    C -->|Não| D[Informar indisponibilidade]
    D --> A
    C -->|Sim| E[Adicionar ao carrinho]
    E --> F{Continuar comprando?}
    F -->|Sim| A
    F -->|Não| G[Revisar carrinho]
    G --> H[Selecionar recebimento]
    H --> I{Entrega ou retirada?}
    I -->|Entrega| J[Informar endereço]
    I -->|Retirada| K[Selecionar pagamento]
    J --> K
    K --> L[Aceitar política de privacidade]
    L --> M[Confirmar pedido]
```

## 4. Fluxograma de pagamento

O pagamento é simulado no navegador, sem integração
com instituições financeiras reais.

```mermaid
flowchart TD
    A[Confirmar pedido]
    A --> B[Validar informações]
    B --> C{Informações válidas?}
    C -->|Não| D[Solicitar correção]
    D --> B
    C -->|Sim| E[Simular pagamento]
    E --> F{Pagamento aprovado?}
    F -->|Não| G[Informar pagamento recusado]
    G --> H[Manter carrinho]
    H --> E
    F -->|Sim| I[Registrar pedido]
    I --> J[Atualizar estoque disponível]
    J --> K[Limpar carrinho]
    K --> L[Acompanhar pedido]
```

## 5. Diagrama de estados do pedido

O acompanhamento utiliza uma simulação de tempo
para representar as etapas de preparação e recebimento.

```mermaid
stateDiagram-v2
    [*] --> PagamentoAprovado

    PagamentoAprovado --> EmPreparacao
    EmPreparacao --> SaiuParaEntrega: Entrega
    EmPreparacao --> ProntoParaRetirada: Retirada

    SaiuParaEntrega --> Concluido
    ProntoParaRetirada --> Concluido

    Concluido --> PontosCreditados
    PontosCreditados --> [*]
```

## 6. Observações

- Os dados são armazenados localmente no navegador.
- Os pagamentos e as entregas são simulados.
- O painel administrativo possui finalidade demonstrativa.
- Não existe integração com servidor ou banco de dados remoto.
- Os atores representam papéis do sistema, sem controle
  real de permissões administrativas.