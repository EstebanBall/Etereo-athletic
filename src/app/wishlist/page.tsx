import React from 'react';
import Link from 'next/link'; // Importamos el Link de Next.js



export default function WishlistPage() { //se exporta la funcion  como default para que se pueda importar en el archivo index.tsx
  return ( // se retorna el JSX, con un main para que se renderice en el navegador
    <main className="max-w-6xl mx-auto py-16 px-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Mi Lista de Deseos ❤️</h1>
        <Link 
          href="/" className="text-blue-600 hover:underline text-sm font-medium"
        >
          ← Volver a la tienda
        </Link>
      </div>

      {/* Por ahora dejamos un estado vacío simulado */}
      <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-xl">
        <p className="text-slate-500 mb-4">Aún no has guardado ningún suplemento en tu lista.</p>
        <Link 
          href="/" 
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-all inline-block"
        >
          Explorar Productos
        </Link>
      </div>
    </main>
  );
}