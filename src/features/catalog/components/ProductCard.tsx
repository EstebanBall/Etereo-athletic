import { Product } from '../types/product';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"> {/* se crea el contenedor general de la card*/}

    <div>  {/* se crea el contenedor del contenido de la tarjeta*/}
      <Link href={`/product/${product.id}`}> {/* se crea el contenedor de la imagen con link para que la emagen sea completamente clickable y redirija a la pagina de detalle del producto. */}
        <div className="w-full h-48 bg-slate-100 rounded-lg flex items-center justify-center mb-4 cursor-pointer hover:opacity-90 transition-all">
          <img src={product.url} alt={product.name} className="w-full h-full object-cover" />
        </div >
      </Link>



      {/* Categoría */}
      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
        {product.category}
      </span>

      {/* Título clickable */}
      <Link href={`/product/${product.id}`}>
        <h3 className="font-bold text-slate-800 mt-3 hover:text-blue-600 transition-colors cursor-pointer">
          {product.name}
        </h3>
      </Link>
       
       {/* Descripcion del producto */}
      <p className="text-sm text-slate-500 mt-1 line-clamp-2">
        {product.description}
      </p>
    </div>

     {/* Precio del producto */}
    <div className="mt-6 flex items-center justify-between">
      <span className="text-xl font-bold text-slate-900">
        ${product.price.toFixed(2)}
      </span>
      
      {/* Aquí añadiremos el botón de favoritos más adelante */}
      <button className="bg-slate-950 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-800 transition-all">
        Ver detalle
      </button>
    </div>
  </div>
);
};
