'use client';

import { useState } from 'react';

export default function ProductSelector({ product, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');

  if (!product || !product.sizes || !product.colors) {
    return <div className="text-gray-600">Loading product options...</div>;
  }

  const sizes = product.sizes.split('|');
  const colors = product.colors.split('|');

  const handleAddToCart = () => {
    setError('');
    
    if (!selectedSize) {
      setError('Please select a size');
      return;
    }
    if (!selectedColor) {
      setError('Please select a color');
      return;
    }

    if (quantity > parseInt(product.stock)) {
      setError(`Only ${product.stock} items available in stock`);
      return;
    }

    onAddToCart({
      productId: product.id,
      productName: product.name,
      price: parseFloat(product.price),
      size: selectedSize,
      color: selectedColor,
      quantity: parseInt(quantity),
      stock: parseInt(product.stock),
      image: product.image
    });

    setSelectedSize('');
    setSelectedColor('');
    setQuantity(1);
  };

  return (
    <div className="space-y-6">
      {/* Size Selector */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-3">
          SIZE
        </label>
        <div className="flex gap-2 flex-wrap">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`w-12 h-12 border-2 rounded font-medium text-sm transition flex items-center justify-center ${
                selectedSize === size
                  ? 'border-black bg-black text-white'
                  : 'border-gray-300 text-gray-900 hover:border-black'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color Selector */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-3">
          COLOR
        </label>
        <div className="grid grid-cols-4 gap-2">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`py-2 px-4 border-2 rounded font-medium transition ${
                selectedColor === color
                  ? 'border-black bg-black text-white'
                  : 'border-gray-300 text-gray-900 hover:border-black'
              }`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity Selector */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-3">
          QUANTITY (Max: {product.stock} available)
        </label>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="border-2 border-black w-10 h-10 rounded hover:bg-black hover:text-white text-gray-900 font-bold transition"
          >
            −
          </button>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Math.min(parseInt(product.stock), parseInt(e.target.value) || 1)))}
            className="border-2 border-black w-16 h-10 rounded text-center font-semibold text-gray-900"
            min="1"
            max={product.stock}
          />
          <button
            onClick={() => setQuantity(Math.min(parseInt(product.stock), quantity + 1))}
            className="border-2 border-black w-10 h-10 rounded hover:bg-black hover:text-white text-gray-900 font-bold transition"
          >
            +
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        className="w-full bg-black text-white py-3 rounded font-semibold hover:bg-gray-900 transition"
      >
        ADD TO CART
      </button>
    </div>
  );
}
