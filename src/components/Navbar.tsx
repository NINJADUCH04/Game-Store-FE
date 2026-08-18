'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav className="bg-white border-b py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/products" className="font-bold text-xl text-blue-600">
          GameStore
        </Link>
        <div>
          {isAuthenticated ? (
            <button onClick={logout} className="text-sm font-medium text-red-600 hover:text-red-800">
              Logout
            </button>
          ) : (
            <Link href="/login" className="text-sm font-medium text-blue-600 hover:text-blue-800">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}