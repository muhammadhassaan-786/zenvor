'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Checkout() {
  const router = useRouter();
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('cod'); // cod or bank
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/auth');
      return;
    }

    setUser(JSON.parse(storedUser));
    const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(storedCart);
  }, [router]);

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userEmail: user.email,
          items: cart,
          totalPrice: parseFloat(getTotalPrice()),
          paymentMethod
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to place order');
      }

      setOrderDetails(data.order);
      setOrderPlaced(true);

      // Clear cart
      localStorage.removeItem('cart');

      // Redirect after showing confirmation
      setTimeout(() => {
        router.push('/');
      }, 5000);
    } catch (error) {
      alert('Error placing order: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Your cart is empty</p>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">✓</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Order Confirmed!
          </h1>
          <p className="text-gray-600 mb-6">
            Thank you for your purchase. Your order has been placed successfully.
          </p>

          {orderDetails && (
            <div className="bg-gray-50 p-6 rounded-lg mb-6 text-left space-y-3">
              <div>
                <p className="text-sm text-gray-600">Order ID</p>
                <p className="font-semibold text-gray-900">#{orderDetails.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-semibold text-gray-900">{orderDetails.userEmail}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Amount</p>
                <p className="font-semibold text-gray-900">${orderDetails.totalPrice}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Payment Method</p>
                <p className="font-semibold text-gray-900">
                  {orderDetails.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Bank Transfer'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <p className="font-semibold text-green-600">{orderDetails.status}</p>
              </div>
            </div>
          )}

          <p className="text-gray-600 text-sm">
            Redirecting to home page in 5 seconds...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white animate-fadeIn">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="md:col-span-1 bg-gray-50 p-6 rounded-lg h-fit">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>

            <div className="space-y-4 mb-6">
              {cart.map((item) => (
                <div key={item.cartId} className="border-b border-gray-200 pb-4">
                  <p className="font-medium text-gray-900">{item.productName}</p>
                  <p className="text-sm text-gray-600">
                    {item.size} - {item.color}
                  </p>
                  <p className="text-sm text-gray-600">
                    Qty: {item.quantity}
                  </p>
                  <p className="font-semibold text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between items-center">
                <p className="text-lg font-bold text-gray-900">Total:</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${getTotalPrice()}
                </p>
              </div>
            </div>
          </div>

          {/* Payment Section */}
          <div className="md:col-span-2 space-y-6">
            {/* User Info */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Delivery To</h2>
              <p className="text-gray-900 font-medium">{user.email}</p>
            </div>

            {/* Payment Method */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h2>

              <div className="space-y-3">
                {/* COD */}
                <label className="flex items-center p-4 border-2 rounded cursor-pointer transition" style={{
                  borderColor: paymentMethod === 'cod' ? 'black' : '#d1d5db',
                  backgroundColor: paymentMethod === 'cod' ? '#f9fafb' : 'white'
                }}>
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4"
                  />
                  <div className="ml-3">
                    <p className="font-semibold text-gray-900">Cash on Delivery (COD)</p>
                    <p className="text-sm text-gray-600">Pay when your order arrives</p>
                  </div>
                </label>

                {/* Bank Transfer */}
                <label className="flex items-center p-4 border-2 rounded cursor-pointer transition" style={{
                  borderColor: paymentMethod === 'bank' ? 'black' : '#d1d5db',
                  backgroundColor: paymentMethod === 'bank' ? '#f9fafb' : 'white'
                }}>
                  <input
                    type="radio"
                    name="payment"
                    value="bank"
                    checked={paymentMethod === 'bank'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4"
                  />
                  <div className="ml-3">
                    <p className="font-semibold text-gray-900">Bank Transfer</p>
                    <p className="text-sm text-gray-600">Transfer funds directly to our account</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Place Order Button */}
            <button
              onClick={handlePlaceOrder}
              disabled={loading}
              className="w-full bg-black text-white py-4 rounded font-semibold hover:bg-gray-900 transition disabled:opacity-50 text-lg"
            >
              {loading ? 'Processing...' : `Place Order - $${getTotalPrice()}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
