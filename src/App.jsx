import { useState } from 'react';
import { Contador } from './components/Contador/Contador';
import { ProdutoLista } from './components/ProdutoLista/ProdutoLista';
import { Carrinho } from './components/Carrinho/Carrinho';

const PRODUTOS_INICIAIS = [
  { id: 1, nome: 'Teclado Mecânico RGB', categoria: 'Periféricos', preco: 289.9 },
  { id: 2, nome: 'Mouse Gamer Sem Fio', categoria: 'Periféricos', preco: 159.5 },
  { id: 3, nome: 'Monitor 24" Full HD', categoria: 'Monitores', preco: 799.0 },
  { id: 4, nome: 'Headset Surround 7.1', categoria: 'Áudio', preco: 219.0 },
];

export function App() {
  const [carrinho, setCarrinho] = useState([]);

  function adicionarAoCarrinho(produto) {
    const novoItem = {
      ...produto,
      uid: `${produto.id}-${Date.now()}-${Math.random()}`,
    };
    setCarrinho([...carrinho, novoItem]);
  }

  function removerDoCarrinho(uid) {
    setCarrinho(carrinho.filter((item) => item.uid !== uid));
  }

  function limparCarrinho() {
    setCarrinho([]);
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-slate-900 text-white py-5 px-6 shadow">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold">Loja Tech React • Estado & Hooks</h1>
          <p className="text-sm text-slate-300">
            Gerenciamento de estado com useState, imutabilidade e validação
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6 space-y-6">
        <Contador />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2">
            <ProdutoLista
              produtos={PRODUTOS_INICIAIS}
              onAdicionar={adicionarAoCarrinho}
            />
          </div>

          <Carrinho
            itens={carrinho}
            onRemover={removerDoCarrinho}
            onLimparCarrinho={limparCarrinho}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
