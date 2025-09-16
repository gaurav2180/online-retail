import React from 'react'
import { Link } from 'react-router-dom'

export default function Sidebar() {
  return (
    <aside className="w-48 h-screen bg-gray-100 p-6 shadow-md flex flex-col items-start fixed top-0 left-0">
      <Link to="/home" className="mb-4 px-3 py-2 rounded hover:bg-blue-100 w-full text-gray-700 transition">
        Home
      </Link>
      <Link to="/products" className="mb-4 px-3 py-2 rounded hover:bg-blue-100 w-full text-gray-700 transition">
        Products
      </Link>
      <Link to="/cart" className="mb-4 px-3 py-2 rounded hover:bg-blue-100 w-full text-gray-700 transition">
        Cart
      </Link>
      <Link to="/orders" className="mb-4 px-3 py-2 rounded hover:bg-blue-100 w-full text-gray-700 transition">
        Orders
      </Link>
      {/* Add more sidebar links as you make more pages */}
    </aside>
  )
}
