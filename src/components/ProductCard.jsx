'use client';

import Link from 'next/link';
import { getProductImage } from '@/lib/imageHandler';

export default function ProductCard({ product }) {
  const imageSrc = getProductImage(product.id, product.image);

  return (
    <Link href={`/product/${product.id}`}>
      <div className="bg-white rounded-lg shadow hover:shadow-xl transition-all duration-500 cursor-pointer overflow-hidden group">
        <div className="relative bg-gray-200 w-full aspect-[4/3] overflow-hidden flex items-center justify-center">
          <img
            src={imageSrc}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 text-lg mb-2 group-hover:text-gray-700 transition-colors duration-300">
            {product.name}
          </h3>
          
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {product.description}
          </p>
          
          <div className="flex justify-between items-center">
            <p className="text-2xl font-bold text-gray-900">
              ${product.price}
            </p>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full transition-colors duration-300 ${product.stock > 50 ? 'bg-green-50 text-green-600' : product.stock > 0 ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'}`}>
              {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
