import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";

export default function Navbar() {
  const user = useSelector(s => s.auth.user);
  const token = useSelector(s => s.auth.token);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Handle logout and redirect
  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="bg-pink-50 shadow-sm border-b border-pink-200">
      <div className="mx-auto flex items-center justify-between py-3 px-5 max-w-4xl">
        <div className="flex items-center space-x-6">
          <Link to="/" className="text-lg font-bold tracking-wide text-pink-600 hover:text-pink-800">
            OnlineRetail
          </Link>
          {token && (
            <>
              <Link to="/profile" className="text-pink-700 hover:text-pink-600">Profile</Link>
              <Link to="/cart" className="text-pink-700 hover:text-pink-600">Cart</Link>
              <Link to="/orders" className="text-pink-700 hover:text-pink-600">Orders</Link>
            </>
          )}
        </div>
        <div className="flex items-center space-x-4">
          {token ? (
            <>
              <span className="text-sm text-pink-600">{user?.name}</span>
              <button
                className="py-1.5 px-4 bg-pink-600 text-white text-sm rounded hover:bg-pink-700 transition"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-pink-600 hover:text-pink-700 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="ml-2 text-pink-700 hover:text-pink-600 transition"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
