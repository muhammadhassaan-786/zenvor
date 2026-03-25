'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Cart() {
  const router = useRouter();
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(storedCart);

    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const removeFromCart = (cartId) => {
    const updatedCart = cart.filter(item => item.cartId !== cartId);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const updateQuantity = (cartId, newQuantity) => {
    if (newQuantity < 1) return;
    
    // Find the item to check stock
    const item = cart.find(i => i.cartId === cartId);
    if (item && newQuantity > item.stock) {
      return; // Silently prevent exceeding stock
    }
    
    const updatedCart = cart.map(item =>
      item.cartId === cartId ? { ...item, quantity: newQuantity } : item
    );
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const handleCheckout = () => {
    if (!user) {
      setShowAuthModal(true);
    } else {
      router.push('/checkout');
    }
  };

  return (
    <div className="min-h-screen bg-white animate-fadeIn">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">Your cart is empty</p>
            <Link href="/" className="text-blue-600 hover:text-blue-800">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Cart Items */}
            <div className="bg-gray-50 rounded-lg overflow-hidden">
              {cart.map((item) => (
                <div key={item.cartId} className="border-b border-gray-200 p-6 flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.productName}</h3>
                    <p className="text-sm text-gray-600 mt-2">
                      Size: {item.size} | Color: {item.color}
                    </p>
                    <p className="text-lg font-bold text-gray-900 mt-2">
                      ${item.price} x {item.quantity}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 ml-4">
                    <button
                      onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                      className="border-2 border-black w-8 h-8 rounded hover:bg-black hover:text-white text-gray-900 font-bold transition"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-semibold text-gray-900">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                      disabled={item.quantity >= item.stock}
                      className="border-2 border-black w-8 h-8 rounded hover:bg-black hover:text-white text-gray-900 font-bold transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      +
                    </button>
                    {item.quantity >= item.stock && (
                      <span className="text-xs text-red-600 font-semibold">Max</span>
                    )}
                    <button
                      onClick={() => removeFromCart(item.cartId)}
                      className="text-red-600 hover:text-red-800 text-sm font-semibold ml-4"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex justify-between items-center mb-4">
                <p className="text-lg font-semibold text-gray-900">Items: {cart.length}</p>
                <p className="text-lg font-semibold text-gray-900">Total: ${getTotalPrice()}</p>
              </div>

              {/* Show Auth Message */}
              {!user && (
                <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded mb-4">
                  Please sign up or log in to proceed with checkout
                </div>
              )}

              <button
                onClick={handleCheckout}
                className="w-full bg-black text-white py-3 rounded font-semibold hover:bg-gray-900 transition mb-4"
              >
                {user ? 'Proceed to Checkout' : 'Sign Up / Log In to Checkout'}
              </button>

              <Link href="/" className="block text-center text-gray-600 hover:text-gray-900">
                Continue Shopping
              </Link>
            </div>
          </div>
        )}

        {/* Auth Modal */}
        {showAuthModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg max-w-md w-full">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Continue to Checkout</h2>
              <p className="text-gray-600 mb-6">
                You need to sign in or create an account to proceed
              </p>
              <button
                onClick={() => {
                  setShowAuthModal(false);
                  router.push('/auth');
                }}
                className="w-full bg-black text-white py-3 rounded font-semibold hover:bg-gray-900 transition"
              >
                Go to Sign In / Sign Up
              </button>
              <button
                onClick={() => setShowAuthModal(false)}
                className="w-full border border-gray-300 text-gray-900 py-3 rounded font-semibold hover:bg-gray-50 transition mt-3"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
