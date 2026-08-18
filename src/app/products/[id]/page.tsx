'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import api from '@/services/api';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  location: string;
}

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  
  // Extract id safely
  const id = params?.id;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    api.get(`/api/products/${id}`)
      .then((res) => {
        setProduct(res.data);
      })
      .catch((err) => {
        setError('Failed to load product details.');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleBuy = async () => {
    if (!product) return;
    try {
      const res = await api.post('/api/orders', { product_id: product.id });
      router.push(`/receipt/${res.data.id}`);
    } catch (err) {
      alert('Failed to complete purchase.');
    }
  };

  if (loading) return <p className="text-center py-12">Loading details...</p>;
  if (error || !product) return <p className="text-center py-12 text-red-500">{error || 'Product not found.'}</p>;

  return (
    <div className="max-w-2xl mx-auto bg-white border p-8 rounded-lg shadow-sm mt-8">
      <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">
        Location: {product.location}
      </span>
      <h1 className="text-3xl font-extrabold text-gray-900 mt-2 mb-4">{product.title}</h1>
      <p className="text-gray-700 text-lg mb-6">{product.description}</p>
      <div className="flex items-center justify-between pt-6 border-t">
        <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
        <button
          onClick={handleBuy}
          className="bg-green-600 text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-green-700 transition cursor-pointer"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}