import { useState } from 'react';

export function Contador() {
  const [count, setCount] = useState(0);

  return (
    <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
      <div>
        <h2 className="text-lg font-bold text-gray-800">Parte 1: Contador com useState</h2>
        <p className="text-sm text-gray-600">
          Clique para observar o ciclo de re-renderização do React.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setCount(count - 1)}
          className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold rounded-lg transition-colors cursor-pointer"
        >
          -
        </button>

        <span className="text-xl font-bold text-blue-600 min-w-[2.5rem] text-center">
          {count}
        </span>

        <button
          type="button"
          onClick={() => setCount(count + 1)}
          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors cursor-pointer"
        >
          +
        </button>
      </div>
    </section>
  );
}
