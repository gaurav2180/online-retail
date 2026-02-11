// // src/components/ProfileDropdown.jsx
// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';

// export default function ProfileDropdown({ show, onHide, isLoggedIn }) {
//   const navigate = useNavigate();

//   return (
//     <div
//       className={`absolute right-0 top-14 z-50 w-[270px] bg-white rounded shadow-xl border border-gray-100 transition 
//         ${show ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`
//       }
//       onMouseLeave={onHide}
//       onMouseEnter={() => {}}
//     >
//       <div className="border-b border-gray-100 px-5 pt-5 pb-3">
//         {!isLoggedIn ? (
//           <>
//             <div className="font-semibold text-gray-700 mb-1">Welcome</div>
//             <div className="text-gray-500 text-sm mb-2">To access account and manage orders</div>
//             <button
//               onClick={() => {
//                 navigate('/login');
//                 onHide();
//               }}
//               className="bg-pink-500 text-white font-semibold py-2 px-4 rounded block w-full text-center mt-1 hover:bg-pink-600 transition"
//             >
//               LOGIN / SIGNUP
//             </button>
//           </>
//         ) : (
//           <>
//             <div className="font-semibold text-pink-600 mb-1">Hello, User!</div>
//             <div className="text-gray-500 text-sm mb-2">Manage your account here</div>
//             {/* ADD USER LOGGED IN ACTIONS */}
//           </>
//         )}
//       </div>
//       <div className="px-5 py-3">
//         <ul className="space-y-2">
//           <li><Link to="/orders" className="text-gray-700 hover:text-pink-600 transition">Orders</Link></li>
//           <li><Link to="/wishlist" className="text-gray-700 hover:text-pink-600 transition">Wishlist</Link></li>
//           <li><Link to="/cart" className="text-gray-700 hover:text-pink-600 transition">Gift Cards</Link></li>
//           <li><Link to="/profile" className="text-gray-700 hover:text-pink-600 transition">Contact Us</Link></li>
//         </ul>
//       </div>
//     </div>
//   );
// }



import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';

export default function ProfileDropdown({ show, onHide, isLoggedIn }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
    onHide();
  };

  if (!show) return null;

  return (
    <>
      {/* Backdrop to close on outside click */}
      <div 
        className="fixed inset-0 z-40" 
        onClick={onHide}
      ></div>

      <div 
        className="absolute top-full right-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50"
        onClick={(e) => e.stopPropagation()}
      >
        {!isLoggedIn ? (
          <>
            {/* Welcome Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-center">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth={2}>
                  <circle cx="12" cy="8" r="4" />
                  <path d="M3 21c0-4 4-6 9-6s9 2 9 6" />
                </svg>
              </div>
              <h3 className="text-white font-bold text-base mb-0.5">Welcome!</h3>
              <p className="text-blue-100 text-xs">Join us today</p>
            </div>

            {/* Login/Signup Button */}
            <div className="p-3">
              <Link
                to="/login"
                onClick={onHide}
                className="block w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-center py-2.5 rounded-lg font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300"
              >
                Login / Sign Up
              </Link>
            </div>

            {/* Menu Items */}
            <div className="py-1 border-t border-gray-100">
              <Link
                to="/orders"
                onClick={onHide}
                className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <div className="w-7 h-7 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth={2.5}>
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                    <line x1="12" y1="22.08" x2="12" y2="12" />
                  </svg>
                </div>
                <span className="font-semibold text-sm text-gray-900">Orders</span>
              </Link>

              <Link
                to="/wishlist"
                onClick={onHide}
                className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <div className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth={2.5}>
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </div>
                <span className="font-semibold text-sm text-gray-900">Wishlist</span>
              </Link>

              <Link
                to="/gift-cards"
                onClick={onHide}
                className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <div className="w-7 h-7 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9333ea" strokeWidth={2.5}>
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M16 3h-8v4h8V3z" />
                  </svg>
                </div>
                <span className="font-semibold text-sm text-gray-900">Gift Cards</span>
              </Link>

              <Link
                to="/contact"
                onClick={onHide}
                className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <div className="w-7 h-7 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth={2.5}>
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <span className="font-semibold text-sm text-gray-900">Contact Us</span>
              </Link>
            </div>
          </>
        ) : (
          <>
            {/* Logged In User */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-center">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth={2}>
                  <circle cx="12" cy="8" r="4" />
                  <path d="M3 21c0-4 4-6 9-6s9 2 9 6" />
                </svg>
              </div>
              <h3 className="text-white font-bold text-base">My Account</h3>
            </div>

            <div className="py-1 border-t border-gray-100">
              <Link
                to="/profile"
                onClick={onHide}
                className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <circle cx="12" cy="8" r="4" />
                    <path d="M3 21v-2a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2" />
                  </svg>
                </div>
                <span className="font-semibold text-sm">My Profile</span>
              </Link>

              <Link
                to="/orders"
                onClick={onHide}
                className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  </svg>
                </div>
                <span className="font-semibold text-sm">Orders</span>
              </Link>

              <Link
                to="/wishlist"
                onClick={onHide}
                className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </div>
                <span className="font-semibold text-sm">Wishlist</span>
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50 transition-colors w-full text-left"
              >
                <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                </div>
                <span className="font-semibold text-sm">Logout</span>
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
