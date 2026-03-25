'use client';

import Link from 'next/link';
import { getProductImage } from '@/lib/imageHandler';

export default function ProductCard({ product }) {
  const imageSrc = getProductImage(product.id, product.image);

  return (
    <Link href={`/product/${product.id}`}>
      <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer overflow-hidden">
        <div className="relative bg-gray-200 w-full aspect-[4/3] overflow-hidden flex items-center justify-center">
          <img
            src={imageSrc}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 text-lg mb-2">
            {product.name}
          </h3>
          
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {product.description}
          </p>
          
          <div className="flex justify-between items-center">
            <p className="text-2xl font-bold text-gray-900">
              ${product.price}
            </p>
            <span className={`text-xs font-semibold ${product.stock > 50 ? 'text-green-600' : product.stock > 0 ? 'text-orange-600' : 'text-red-600'}`}>
              {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
