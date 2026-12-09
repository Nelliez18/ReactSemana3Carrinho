import { useState } from 'react';

export function Carrinho({ itens, onRemover, onLimparCarrinho }) {
  const [nome, setNome] = useState('');
  const [erroNome, setErroNome] = useState('');
  const [pedidoFinalizado, setPedidoFinalizado] = useState(false);

  const valorTotal = itens.reduce((soma, item) => soma + item.preco, 0);

  function handleCheckout(e) {
    e.preventDefault();

    if (!nome.trim()) {
      setErroNome('Por favor, informe seu nome completo para finalizar o pedido.');
      setPedidoFinalizado(false);
      return;
    }

    setErroNome('');
    setPedidoFinalizado(true);
    setNome('');
    onLimparCarrinho();
  }

  return (
    <aside className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col gap-5">
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <h2 className="text-xl font-bold text-gray-800">Carrinho</h2>
        <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-1 rounded-full">
          {itens.length} {itens.length === 1 ? 'item' : 'itens'}
        </span>
      </div>

      {itens.length === 0 ? (
        <p className="text-sm text-gray-500 py-4 text-center">
          Seu carrinho está vazio. Adicione produtos ao lado.
        </p>
      ) : (
        <ul className="divide-y divide-gray-100 max-h-60 overflow-y-auto">
          {itens.map((item) => (
            <li
              key={item.uid}
              className="py-2.5 flex items-center justify-between gap-2 text-sm"
            >
              <div>
                <p className="font-medium text-gray-800">{item.nome}</p>
                <p className="text-gray-500">
                  R$ {item.preco.toFixed(2).replace('.', ',')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onRemover(item.uid)}
                className="text-red-600 hover:text-red-800 hover:bg-red-50 px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer"
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="border-t border-gray-200 pt-3 flex items-center justify-between">
        <span className="font-semibold text-gray-700">Total:</span>
        <span className="text-xl font-bold text-gray-900">
          R$ {valorTotal.toFixed(2).replace('.', ',')}
        </span>
      </div>

      <form onSubmit={handleCheckout} className="border-t border-gray-100 pt-4 space-y-3">
        <h3 className="font-bold text-gray-800 text-sm">Finalizar Pedido (Checkout)</h3>

        <div className="flex flex-col gap-1">
          <label htmlFor="nomeCliente" className="text-sm font-medium text-gray-700">
            Nome do Cliente
          </label>
          <input
            id="nomeCliente"
            type="text"
            value={nome}
            onChange={(e) => {
              setNome(e.target.value);
              if (erroNome) setErroNome('');
            }}
            placeholder="Digite seu nome..."
            className={`px-3 py-2 border rounded-lg outline-none transition-all text-sm ${
              erroNome
                ? 'border-red-500 bg-red-50 focus:ring-2 focus:ring-red-200'
                : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
            }`}
          />
          {erroNome && (
            <span className="text-xs font-medium text-red-600">
              {erroNome}
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={itens.length === 0}
          className="w-full py-2.5 px-4 rounded-lg font-semibold text-white bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          Finalizar Compra
        </button>

        {pedidoFinalizado && (
          <div className="p-3 rounded-lg bg-green-50 border border-green-300 text-green-800 text-xs font-medium">
            Pedido confirmado com sucesso! Obrigado pela compra.
          </div>
        )}
      </form>
    </aside>
  );
}
