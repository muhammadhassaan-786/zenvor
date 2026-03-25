'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Navigation() {
  const router = useRouter();
  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(null);

  // Update cart count when component mounts
  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartCount(cart.length);

    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    setUser(null);
    setCartCount(0);
    router.push('/');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 animate-slideInLeft">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-gray-700 transition-colors duration-300">
          ZENVOR
        </Link>
        
        <div className="flex items-center gap-6">
          <Link href="/" className="text-gray-700 hover:text-gray-900 transition-colors duration-300">
            Shop
          </Link>
          
          <Link href="/cart" className="relative group">
            <div className="text-gray-700 hover:text-gray-900 flex items-center gap-1 transition-colors duration-300">
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-scaleIn">
                  {cartCount}
                </span>
              )}
            </div>
          </Link>

          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600 animate-fadeInUp">{user.email}</span>
              <button
                onClick={handleLogout}
                className="bg-gray-200 hover:bg-gray-300 text-gray-900 px-4 py-2 rounded text-sm transition-all duration-300 transform hover:scale-105"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link href="/auth" className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900 text-sm transition-all duration-300 transform hover:scale-105">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
