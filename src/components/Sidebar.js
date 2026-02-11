// import React from 'react'
// import { Link } from 'react-router-dom'

// export default function Sidebar() {
//   return (
//     <aside className="w-48 h-screen bg-gray-100 p-6 shadow-md flex flex-col items-start fixed top-0 left-0">
//       <Link to="/home" className="mb-4 px-3 py-2 rounded hover:bg-blue-100 w-full text-gray-700 transition">
//         Home
//       </Link>
//       <Link to="/products" className="mb-4 px-3 py-2 rounded hover:bg-blue-100 w-full text-gray-700 transition">
//         Products
//       </Link>
//       <Link to="/cart" className="mb-4 px-3 py-2 rounded hover:bg-blue-100 w-full text-gray-700 transition">
//         Cart
//       </Link>
//       <Link to="/orders" className="mb-4 px-3 py-2 rounded hover:bg-blue-100 w-full text-gray-700 transition">
//         Orders
//       </Link>
//       {/* Add more sidebar links as you make more pages */}
//     </aside>
//   )
//}
//src/components/Sidebar.js
// import React from 'react';
// import { Link } from 'react-router-dom';

// export default function Sidebar() {
//   return (
//     <aside className="w-52 min-h-full bg-gray-100 p-6 shadow-md flex flex-col items-start">
//       <Link
//         to="/home"
//         className="mb-4 px-3 py-2 rounded hover:bg-blue-100 w-full text-gray-700 transition text-sm font-semibold"
//       >
//         Home
//       </Link>
//       <Link
//         to="/products"
//         className="mb-4 px-3 py-2 rounded hover:bg-blue-100 w-full text-gray-700 transition text-sm font-semibold"
//       >
//         Products
//       </Link>
//       <Link
//         to="/cart"
//         className="mb-4 px-3 py-2 rounded hover:bg-blue-100 w-full text-gray-700 transition text-sm font-semibold"
//       >
//         Cart
//       </Link>
//       <Link
//         to="/orders"
//         className="mb-4 px-3 py-2 rounded hover:bg-blue-100 w-full text-gray-700 transition text-sm font-semibold"
//       >
//         Orders
//       </Link>
//       {/* Add more sidebar links as you make more pages */}
//     </aside>
//   );
// }


import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const HomeIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const ProductsIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="9" y1="21" x2="9" y2="9" />
  </svg>
);

const CartIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const OrdersIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

const WishlistIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const ProfileIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { path: '/home', label: 'Home', icon: HomeIcon },
    { path: '/products', label: 'Products', icon: ProductsIcon },
    { path: '/cart', label: 'Cart', icon: CartIcon },
    { path: '/orders', label: 'Orders', icon: OrdersIcon },
    { path: '/wishlist', label: 'Wishlist', icon: WishlistIcon },
    { path: '/profile', label: 'Profile', icon: ProfileIcon },
  ];

  return (
    <aside className="w-64 sticky top-20 h-[calc(100vh-5rem)] bg-white border-r border-gray-200 shadow-sm overflow-y-auto">
      <div className="flex flex-col h-full p-4">
        
        {/* Menu Items */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                }`}
              >
                <div className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
                  <Icon active={isActive} />
                </div>
                <span className="font-semibold text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Help Card */}
        <div className="mt-auto pt-6">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
            </div>
            <h4 className="font-bold text-sm text-gray-800 mb-1">Need Help?</h4>
            <p className="text-xs text-gray-600 mb-3">Contact support</p>
            <button className="w-full bg-blue-600 text-white text-xs font-semibold py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Get Support
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
