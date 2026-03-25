'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ProductSelector from '@/components/ProductSelector';
import { getProductImage } from '@/lib/imageHandler';

export default function ProductDetail() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchProduct();
  }, [params.id]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${params.id}`);
      const data = await response.json();
      setProduct(data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push({
      ...item,
      cartId: Date.now()
    });
    localStorage.setItem('cart', JSON.stringify(cart));
    
    setSuccessMessage('Added to cart successfully!');
    setTimeout(() => {
      setSuccessMessage('');
      router.push('/cart');
    }, 1500);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Product not found</p>
      </div>
    );
  }

  const imageSrc = getProductImage(product.id, product.image);

  // Sample features and trust metrics (these should ideally come from the database)
  const features = [
    '100% Cotton with a premium super soft feel.',
    'Features an imported metal zipper.',
    'Side slit for better fit and comfort.',
    'Fairly produced, certified and triple audited.',
    'Slim ribbed collar for crisp look.',
    'Material: High Quality 100% Cotton Pique.'
  ];

  return (
    <div className="min-h-screen bg-white animate-fadeIn">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="flex items-center justify-center bg-gray-100 rounded-lg aspect-[4/3] relative overflow-hidden animate-slideInLeft">
            <img
              src={imageSrc}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Product Details */}
          <div className="space-y-8 animate-slideInRight">
            {/* Product Name */}
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
            </div>

            {/* Price Section */}
            <div className="border-b pb-6">
              <p className="text-3xl font-bold text-gray-900 mb-2">
                Rs.{product.price}
              </p>
              <p className="text-sm text-gray-600">
                Tax included. Shipping calculated at checkout.
              </p>
            </div>



            {/* Product Selector */}
            <ProductSelector product={product} onAddToCart={handleAddToCart} />

            {/* Success Message */}
            {successMessage && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded animate-fadeInUp">
                {successMessage}
              </div>
            )}

            {/* Product Features */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Details</h3>
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 animate-fadeInUp" style={{ animationDelay: `${index * 50}ms` }}>
                    <span className="text-gray-400 mt-1">•</span>
                    <p className="text-gray-700">{feature}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
