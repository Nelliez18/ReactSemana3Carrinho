import { useState } from 'react';

export function ProdutoLista({ produtos, onAdicionar }) {
  const [adicionadoId, setAdicionadoId] = useState(null);

  function handleClick(produto) {
    onAdicionar(produto);
    setAdicionadoId(produto.id);

    setTimeout(() => {
      setAdicionadoId((atual) => (atual === produto.id ? null : atual));
    }, 900);
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Produtos Disponíveis</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {produtos.map((produto) => {
          const foiAdicionado = adicionadoId === produto.id;

          return (
            <div
              key={produto.id}
              className="border border-gray-200 rounded-lg p-4 flex flex-col justify-between gap-3 hover:border-blue-300 transition-colors"
            >
              <div>
                <h3 className="font-semibold text-gray-800">{produto.nome}</h3>
                <p className="text-sm text-gray-500">{produto.categoria}</p>
                <p className="text-lg font-bold text-gray-900 mt-2">
                  R$ {produto.preco.toFixed(2).replace('.', ',')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleClick(produto)}
                className={`w-full py-2 px-4 rounded-lg font-medium text-white transition-all cursor-pointer ${
                  foiAdicionado
                    ? 'bg-green-600 scale-[0.98]'
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {foiAdicionado ? '✓ Adicionado!' : 'Adicionar ao Carrinho'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
