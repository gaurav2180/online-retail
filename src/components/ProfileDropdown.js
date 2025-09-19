// src/components/ProfileDropdown.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function ProfileDropdown({ show, onHide, isLoggedIn }) {
  const navigate = useNavigate();

  return (
    <div
      className={`absolute right-0 top-14 z-50 w-[270px] bg-white rounded shadow-xl border border-gray-100 transition 
        ${show ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`
      }
      onMouseLeave={onHide}
      onMouseEnter={() => {}}
    >
      <div className="border-b border-gray-100 px-5 pt-5 pb-3">
        {!isLoggedIn ? (
          <>
            <div className="font-semibold text-gray-700 mb-1">Welcome</div>
            <div className="text-gray-500 text-sm mb-2">To access account and manage orders</div>
            <button
              onClick={() => {
                navigate('/login');
                onHide();
              }}
              className="bg-pink-500 text-white font-semibold py-2 px-4 rounded block w-full text-center mt-1 hover:bg-pink-600 transition"
            >
              LOGIN / SIGNUP
            </button>
          </>
        ) : (
          <>
            <div className="font-semibold text-pink-600 mb-1">Hello, User!</div>
            <div className="text-gray-500 text-sm mb-2">Manage your account here</div>
            {/* ADD USER LOGGED IN ACTIONS */}
          </>
        )}
      </div>
      <div className="px-5 py-3">
        <ul className="space-y-2">
          <li><Link to="/orders" className="text-gray-700 hover:text-pink-600 transition">Orders</Link></li>
          <li><Link to="/wishlist" className="text-gray-700 hover:text-pink-600 transition">Wishlist</Link></li>
          <li><Link to="/cart" className="text-gray-700 hover:text-pink-600 transition">Gift Cards</Link></li>
          <li><Link to="/profile" className="text-gray-700 hover:text-pink-600 transition">Contact Us</Link></li>
        </ul>
      </div>
    </div>
  );
}