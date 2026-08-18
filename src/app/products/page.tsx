'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  location: string;
}

export default function ProductsPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated && typeof window !== 'undefined' && !localStorage.getItem('token')) {
      router.push('/login');
      return;
    }

    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params: any = { page, page_size: 6 };
        if (location) params.location = location;

        const res = await api.get('/api/products', { params });
        setProducts(res.data.items);
        setTotalPages(res.data.total_pages);
      } catch (err) {
        console.error('Failed to load products', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [page, location, isAuthenticated, router]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h1 className="text-3xl font-bold">Digital Game Catalog</h1>
        <select
          value={location}
          onChange={(e) => { setLocation(e.target.value); setPage(1); }}
          className="border p-2 rounded bg-white"
        >
          <option value="">All Locations</option>
          <option value="JO">Jordan (JO)</option>
          <option value="SA">Saudi Arabia (SA)</option>
        </select>
      </div>

      {loading ? (
        <p className="text-center py-12 text-gray-500">Loading products...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((item) => (
            <div key={item.id} className="bg-white border rounded-lg p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase px-2 py-1 bg-gray-100 rounded text-gray-600">
                  {item.location}
                </span>
                <h2 className="text-xl font-extrabold text-blue-900 mt-2 mb-1">
                  {item.title}
                </h2>
                <p className="text-gray-600 text-sm line-clamp-2 mb-4">{item.description}</p>
              </div>
              <div className="flex justify-between items-center mt-4 pt-3 border-t">
                <span className="text-lg font-bold">${item.price.toFixed(2)}</span>
                <Link
                  href={`/products/${item.id}`}
                  className="bg-blue-600 text-white px-4 py-1.5 rounded text-sm hover:bg-blue-700"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      <div className="flex justify-center items-center gap-4 mt-8">
        <button
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span className="text-sm">Page {page} of {totalPages}</span>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}