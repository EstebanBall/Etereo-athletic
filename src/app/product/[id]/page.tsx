import React from 'react';
import Link from 'next/link';

// el siguiente contrato  es para recibir los parametros de la url, en esta caso especial es el ID del producto especifico y verlo en la pagina de detalle del producto.

interface ProductDetailPageProps {
  params: { //params es la variable que recibe los parametros de la url, en este caso el ID del producto. el cual es un string debido que asi se usan en las urls.
    id: string; //id es el parametro que recibe la url, en este caso el ID del producto.
  };
} // el contrato dice que es oblifatoria recibir el ID para poder renderizar la pagina de detalle del producto. 


// En Next.js 15, params se recibe de esta manera en las páginas de servidor
export default async function ProductDetailPage({ params }: ProductDetailPageProps) { // se exporta la funcion como default y async, especificando el contrato de ProductDetailPageProps 
// para recibir los parametros de la url.

// Desestructuramos el ID que viene en la URL (ej: /product/1 -> id es "1")
  const { id } = params; 

  return (
    <main className="max-w-4xl mx-auto py-16 px-6">
      <Link href="/" className="text-slate-500 hover:text-slate-800 text-sm mb-6 inline-block">
        ← Volver al catálogo
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-4">
        {/* Lado Izquierdo: Imagen simulada */}
        <div className="w-full h-80 bg-slate-100 rounded-xl flex items-center justify-center border border-slate-200">
          <span className="text-slate-400">Imagen del Producto {id}</span>
        </div>

        {/* Lado Derecho: Información */}
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-5,0 px-2.5 py-1 rounded-full">
            Suplemento Premium
          </span>
          <h1 className="text-3xl font-bold text-slate-800 mt-3 mb-2">Producto ID: {id}</h1>
          <p className="text-2xl font-semibold text-slate-900 mb-4">$XX.XX</p>
          
          <p className="text-slate-600 mb-6 leading-relaxed">
            Esta es una vista de detalle dinámica. La próxima semana, este componente buscará 
            el ID `{id}` en la base de datos real para mostrar su nombre, sabor y tabla nutricional.
          </p>

          <button className="w-full bg-slate-900 text-white py-3 rounded-lg font-medium hover:bg-slate-800 transition-all">
            Añadir al Carrito
          </button>
        </div>
      </div>
    </main>
  );
}