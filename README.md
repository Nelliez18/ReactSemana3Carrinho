# Carrinho de Compras Interativo com React e Tailwind CSS

Aplicação desenvolvida para praticar gerenciamento de estado com `useState`, imutabilidade com spread operator, feedback visual dinâmico e validação de formulário com Tailwind CSS.

## Como executar

1. Clone o repositório
2. Instale as dependências: `npm install`
3. Inicie o servidor: `npm run dev`

---

## Reflexão – Imutabilidade e Spread Operator no React (Parte 4)

### Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`)?

No React, a atualização da interface depende da detecção de mudança de estado. Para decidir se um componente precisa ser re-renderizado, o React compara a **referência de memória** do estado anterior com a do novo estado (`Object.is`).

Quando usamos `carrinho.push(item)`, o array original é modificado internamente, mas a **referência na memória continua exatamente a mesma**. Como consequência:
1. O React não percebe que houve alteração e **não dispara a re-renderização** da tela, deixando a interface desatualizada.
2. Mutações diretas podem causar bugs difíceis de rastrear em componentes filhos e quebrar recursos de otimização como `React.memo` e `useEffect`.

### Qual a importância do spread operator (`[...carrinho, item]`) no React?

O **spread operator** cria um **novo array** na memória, copiando todos os elementos existentes de `carrinho` e adicionando o novo `item` ao final, sem alterar o array original.

Com essa abordagem imutável:
* O React identifica imediatamente que há uma nova referência de array ao chamar `setCarrinho([...carrinho, item])`.
* O ciclo de re-renderização é acionado de forma previsível e segura, atualizando a lista de itens e o cálculo do valor total na tela.
