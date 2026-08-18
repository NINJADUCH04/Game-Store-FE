'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/services/api';
import Link from 'next/link';

export default function ReceiptPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    api.get(`/api/orders/${id}`)
      .then((res) => setOrder(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!order) return <p className="text-center py-12">Loading receipt...</p>;

  return (
    <div className="max-w-md mx-auto bg-white border p-6 rounded-lg shadow-md mt-8">
      <div className="border-b pb-4 mb-4 text-center">
        <h1 className="text-2xl font-bold text-green-600">Purchase Successful!</h1>
        <p className="text-xs text-gray-500 mt-1">Order ID: {order.id}</p>
      </div>
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Item:</span>
          <span className="font-semibold">{order.product.title}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Location:</span>
          <span>{order.product.location}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Date:</span>
          <span>{new Date(order.created_at).toLocaleDateString()}</span>
        </div>
        <div className="flex justify-between text-lg font-bold border-t pt-3">
          <span>Total Paid:</span>
          <span>${order.unit_price.toFixed(2)}</span>
        </div>
      </div>
      <Link
        href="/products"
        className="block text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Back to Products
      </Link>
    </div>
  );
}