'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';

export default function Home() {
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

  // Categorize products
  const categories = {
    casual: {
      title: 'Casual Collection',
      description: 'Everyday wear for modern lifestyle',
      products: products.filter(p => [1, 4, 7].includes(parseInt(p.id))),
      slug: 'casual'
    },
    luxury: {
      title: 'Luxury Line',
      description: 'Premium fabrics and exquisite finishes',
      products: products.filter(p => [2, 6, 8].includes(parseInt(p.id))),
      slug: 'luxury'
    },
    professional: {
      title: 'Professional Wear',
      description: 'Perfect for corporate and formal occasions',
      products: products.filter(p => [3, 9, 12].includes(parseInt(p.id))),
      slug: 'professional'
    },
    comfort: {
      title: 'Summer Comfort',
      description: 'Breathable and lightweight for warm seasons',
      products: products.filter(p => [5, 10, 11].includes(parseInt(p.id))),
      slug: 'comfort'
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-32">
        <div className="max-w-6xl mx-auto px-4 text-center animate-fadeInUp">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">ZENVOR</h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-4">
            Elevate Your Style
          </p>
          <p className="text-lg text-gray-400 mb-8">
            Crafted with precision. Designed for excellence.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="#casual" className="px-8 py-3 bg-white text-black font-semibold rounded hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
              Shop Now
            </Link>
            <Link href="#luxury" className="px-8 py-3 border-2 border-white text-white font-semibold rounded hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105">
              Explore Premium
            </Link>
          </div>
        </div>
      </section>

      {/* Category Sections */}
      {Object.entries(categories).map(([key, category], index) => (
        <section 
          key={key} 
          id={key}
          className="py-20 px-4 border-t border-gray-100 animate-fadeInUp"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <div className="mb-16 text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
                {category.title}
              </h2>
              <p className="text-lg text-gray-600">
                {category.description}
              </p>
              <div className="h-1 w-16 bg-gradient-to-r from-gray-900 to-gray-700 mx-auto mt-6"></div>
            </div>

            {/* Products Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="bg-gray-100 rounded-lg aspect-[4/3] animate-pulse"></div>
                ))}
              </div>
            ) : category.products.length > 0 ? (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                  {category.products.map((product, idx) => (
                    <div
                      key={product.id}
                      className="animate-scaleIn"
                      style={{ animationDelay: `${idx * 50}ms` }}
                    >
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
                
                {/* Explore More Button */}
                <div className="flex justify-end">
                  <Link 
                    href={`/collections/${category.slug}`}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white font-semibold rounded hover:bg-gray-900 transition-all duration-300 transform hover:scale-105 group animate-slideInRight"
                  >
                    <span>Explore More</span>
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center animate-fadeInUp">
          <h2 className="text-4xl font-bold mb-6">Discover Premium Quality</h2>
          <p className="text-lg text-gray-300 mb-8">
            From everyday classics to luxury pieces, find your perfect fit in our curated collection
          </p>
          <Link 
            href="#casual" 
            className="inline-block px-8 py-4 bg-white text-black font-bold rounded hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
          >
            Browse All Collections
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
