// src/components/ProductCard.js
import React from 'react';
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="border rounded-md shadow-sm p-4 group hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        <img
          src={product.img || 'https://via.placeholder.com/300x400?text=No+Image'}
          alt={product.name}
          className="w-full h-64 object-cover rounded-md"
        />
      </div>
      <div className="mt-3">
        <h3 className="text-lg font-semibold text-gray-900 truncate">{product.name}</h3>
        <p className="text-sm text-gray-600 truncate">{product.description.slice(0, 80)}{product.description.length > 80 ? '...' : ''}</p>
        <p className="mt-1 text-blue-600 font-semibold">${product.price && product.price.toFixed(2)}</p>
        <Link to={`/product/${product.id}`}>
          <button className="mt-2 bg-pink-600 hover:bg-pink-700 text-white px-3 py-1 rounded">View Details</button>
        </Link>
      </div>
    </div>
  );
}