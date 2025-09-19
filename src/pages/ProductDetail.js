import React, { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";

const BASE_URL = "http://localhost:8083/api";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // Try fetching from all endpoints for convenience
    Promise.all([
      fetch(`${BASE_URL}/women/${id}`).then(res => res.ok ? res.json() : null).catch(() => null),
      fetch(`${BASE_URL}/men/${id}`).then(res => res.ok ? res.json() : null).catch(() => null),
      fetch(`${BASE_URL}/kids/${id}`).then(res => res.ok ? res.json() : null).catch(() => null),
    ]).then(([womenP, menP, kidsP]) => {
      setProduct(womenP || menP || kidsP);
    });
  }, [id]);

  if (!product) return <div className="p-8 pt-20">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto bg-white rounded shadow p-8 mt-10">
      <div className="flex flex-col md:flex-row gap-8">
        <img
          src={product.img || 'https://via.placeholder.com/300x400?text=No+Image'}
          alt={product.name}
          className="w-full md:w-80 h-80 object-cover rounded"
        />
        <div>
          <h2 className="text-3xl font-bold text-pink-700 mb-2">{product.name}</h2>
          <p className="text-lg font-semibold text-gray-900 mb-2">${product.price && product.price.toFixed(2)}</p>
          <div className="text-gray-500 mb-4">Category: {product.category}</div>
          <div className="text-gray-700 mb-4">{product.description}</div>
          <div className="mb-4">
            <span className="font-medium">Stock:</span> {product.stock > 0 ? product.stock : "Out of Stock"}
          </div>
          <div className="flex gap-3">
            <button className="bg-green-600 text-white px-5 py-2 rounded hover:bg-green-700 transition">Add to Cart</button>
            <button className="bg-pink-600 text-white px-5 py-2 rounded hover:bg-pink-700 transition">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}