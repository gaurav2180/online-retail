import React from 'react';

export default function ProductCard({ product }) {
  return (
    <div className="border rounded-md shadow-sm p-4 relative group hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        <img
          src={product.image || 'https://via.placeholder.com/300x400?text=No+Image'}
          alt={product.name}
          className="w-full h-64 object-cover rounded-md"
        />
        <button className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md hover:bg-red-100 transition">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-gray-400 group-hover:text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </button>
      </div>
      <div className="mt-3">
        <div className="flex flex-wrap gap-1 mb-1">
          {product.labels && product.labels.map((label, idx) => (
            <span
              key={idx}
              className="text-xs font-semibold text-blue-700 bg-blue-100 px-2 py-0.5 rounded"
            >
              {label}
            </span>
          ))}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 truncate">{product.name}</h3>
        <p className="text-sm text-gray-600 truncate">{product.description}</p>
        <p className="mt-1 text-blue-600 font-semibold">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
}
