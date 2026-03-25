'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';

export default function CollectionPage() {
  const params = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const categoryConfig = {
    casual: {
      title: 'Casual Collection',
      description: 'Discover our curated selection of everyday casual wear',
      color: 'from-blue-600 to-blue-800',
      productIds: [1, 4, 7]
    },
    luxury: {
      title: 'Luxury Line',
      description: 'Experience the epitome of premium fashion and craftsmanship',
      color: 'from-purple-600 to-purple-800',
      productIds: [2, 6, 8]
    },
    professional: {
      title: 'Professional Wear',
      description: 'Elevate your corporate wardrobe with our professional collection',
      color: 'from-gray-700 to-gray-900',
      productIds: [3, 9, 12]
    },
    comfort: {
      title: 'Summer Comfort',
      description: 'Stay cool and stylish with our breathable summer collection',
      color: 'from-orange-500 to-orange-700',
      productIds: [5, 10, 11]
    }
  };

  const category = categoryConfig[params.category];

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center animate-fadeInUp">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Collection Not Found</h1>
          <Link href="/" className="text-blue-600 hover:text-blue-800 font-semibold">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const filteredProducts = products.filter(p => category.productIds.includes(parseInt(p.id)));

  return (
    <div className="min-h-screen bg-white animate-fadeIn">
      {/* Hero Section */}
      <section className={`bg-gradient-to-br ${category.color} text-white py-20`}>
        <div className="max-w-6xl mx-auto px-4 text-center animate-fadeInUp">
          <Link href="/" className="inline-block mb-6 text-gray-200 hover:text-white transition-colors duration-300">
            ← Back to Home
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">
            {category.title}
          </h1>
          <p className="text-xl text-gray-100 mb-2">
            {category.description}
          </p>
          <div className="h-1 w-24 bg-white mx-auto mt-6"></div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header Stats */}
          <div className="mb-12 animate-slideInLeft">
            <p className="text-lg text-gray-600 mb-2">
              Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
            <h2 className="text-3xl font-bold text-gray-900">
              Find Your Perfect Style
            </h2>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-100 rounded-lg aspect-[4/3] animate-pulse"></div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, idx) => (
                <div
                  key={product.id}
                  className="animate-scaleIn"
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 animate-fadeInUp">
              <p className="text-gray-600 text-lg">No products found in this collection</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center animate-fadeInUp">
          <h2 className="text-4xl font-bold mb-6">Didn't find what you're looking for?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Browse our other premium collections or contact us for custom requests
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-4 bg-white text-black font-bold rounded hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
          >
            Explore All Collections
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-300 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-lg font-semibold">&copy; 2024 ZENVOR. All rights reserved.</p>
          <p className="text-sm text-gray-500 mt-2">
            Premium clothing delivered with care
          </p>
        </div>
      </footer>
    </div>
  );
}
