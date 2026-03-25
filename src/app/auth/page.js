'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Auth() {
  const router = useRouter();
  const [step, setStep] = useState('email'); // email or password
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isNewUser, setIsNewUser] = useState(false); // true for signup, false for login
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email');
      return;
    }

    // Check if user exists
    setLoading(true);
    try {
      const response = await fetch('/api/auth/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await response.json();
      
      if (response.ok) {
        setIsNewUser(!data.exists);
        setStep('password');
      } else {
        setError('Failed to check email');
      }
    } catch {
      setError('Failed to check email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!password) {
      setError('Please enter your password');
      return;
    }

    if (isNewUser) {
      if (password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match');
        return;
      }
    }

    setLoading(true);
    try {
      const endpoint = isNewUser ? '/api/auth/signup' : '/api/auth/login';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'An error occurred');
        return;
      }

      // Save user to localStorage
      localStorage.setItem('user', JSON.stringify({
        email: data.user.email,
        id: data.user.id
      }));

      router.push('/checkout');
    } catch (error) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-12 px-4 animate-fadeIn">
      <div className="w-full max-w-sm animate-scaleIn">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">ZENVOR</h1>
        </div>

        {/* Email Step */}
        {step === 'email' && (
          <form onSubmit={handleEmailSubmit} className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                Sign in to your account
              </h2>
              <p className="text-gray-600 text-sm">
                Enter your email to get started
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
                {error}
              </div>
            )}

            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-gray-300 rounded font-medium text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded font-semibold hover:bg-gray-900 transition disabled:opacity-50"
            >
              {loading ? 'Please wait...' : 'Continue'}
            </button>
          </form>
        )}

        {/* Mode Selection Step */}
        {step === 'mode' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                {email}
              </h2>
              <p className="text-gray-600 text-sm">
                {isNewUser ? 'Create a new account' : 'Enter your password'}
              </p>
            </div>

            <button
              onClick={() => setStep('password')}
              className="w-full text-left px-4 py-3 border border-gray-300 rounded hover:bg-gray-50"
            >
              <p className="text-sm text-gray-600">{email}</p>
            </button>

            <button
              onClick={() => setStep('password')}
              className="w-full bg-black text-white py-3 rounded font-semibold hover:bg-gray-900 transition"
            >
              Continue
            </button>

            <button
              onClick={() => {
                setEmail('');
                setPassword('');
                setConfirmPassword('');
                setStep('email');
              }}
              className="w-full text-center text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Use a different email
            </button>
          </div>
        )}

        {/* Password Step */}
        {step === 'password' && (
          <form onSubmit={handlePasswordSubmit} className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                {isNewUser ? 'Create a password' : 'Enter your password'}
              </h2>
              <p className="text-gray-600 text-sm">{email}</p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
                {error}
              </div>
            )}

            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isNewUser ? 'Create a password' : 'Enter your password'}
                className="w-full px-4 py-3 border border-gray-300 rounded font-medium text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {isNewUser && (
              <div>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full px-4 py-3 border border-gray-300 rounded font-medium text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded font-semibold hover:bg-gray-900 transition disabled:opacity-50"
            >
              {loading ? 'Please wait...' : (isNewUser ? 'Create Account' : 'Sign In')}
            </button>

            <button
              type="button"
              onClick={() => {
                setPassword('');
                setConfirmPassword('');
                setStep('email');
              }}
              className="w-full text-center text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Back
            </button>
          </form>
        )}

        {/* Footer */}
        <div className="mt-12 text-center text-gray-600 text-xs">
          <p>Protected by reCAPTCHA and subject to the ZENVOR</p>
          <p>
            <a href="#" className="text-blue-600 hover:text-blue-800">Privacy Policy</a>
            {' '} and{' '}
            <a href="#" className="text-blue-600 hover:text-blue-800">Terms of Service</a>
          </p>
        </div>
      </div>
    </div>
  );
}
