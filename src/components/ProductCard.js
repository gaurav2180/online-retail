import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';
import { useWishlist } from '../features/wishlist/WishlistContext'; // <-- import the context

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const userId = useSelector(state => state.auth.user?.id || "123");
  const [showPopup, setShowPopup] = useState(false);

  // Wishlist context
  const { toggle, isWished } = useWishlist();

  const handleAddToCart = () => {
    dispatch(addToCart({ productId: product.id, quantity: 1, userId }));
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 1100);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggle(product.id);
  };

  return (
    <div className="border rounded-lg shadow-sm p-4 group hover:shadow-md transition-shadow duration-200 bg-white relative">
      {/* Popup */}
      {showPopup && (
        <div className="absolute z-10 left-1/2 -translate-x-1/2 top-1 bg-green-500 text-white text-xs px-4 py-2 rounded shadow font-semibold animate-bounce transition">
          Added to Cart!
        </div>
      )}
      <div className="relative">
        <img
          src={product.img || 'https://via.placeholder.com/300x400?text=No+Image'}
          alt={product.name}
          className="w-full h-64 object-cover rounded-lg"
        />
      </div>
      <div className="mt-3">
        <h3 className="text-lg font-semibold text-gray-900 truncate">{product.name}</h3>
        <p className="text-sm text-gray-600 truncate">
          {product.description.slice(0, 80)}{product.description.length > 80 ? '...' : ''}
        </p>
        <div className="flex items-center justify-between mt-1 mb-1">
          <span className="text-blue-600 font-semibold text-base">
            ${product.price && product.price.toFixed(2)}
          </span>
          {/* Heart Toggle - SVG Based */}
          <button
            title={isWished(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
            onClick={handleWishlist}
            className="ml-2 transition"
            style={{
              background: "none",
              border: "none",
              outline: "none",
              width: "32px",
              height: "32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              padding: 0,
            }}
          >
            {isWished(product.id) ? (
              // Filled Heart SVG
              <svg
                viewBox="0 0 24 24"
                width="28"
                height="28"
                fill="#ec4899"          // Tailwind pink-500
                stroke="#ec4899"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 21s-8-6.28-8-11.24c0-2.67 2.07-4.76 4.84-4.76 1.8 0 3.16 1.14 3.16 1.14s1.36-1.14 3.16-1.14C19.93 5 22 7.09 22 9.76c0 4.96-8 11.24-8 11.24z" />
              </svg>
            ) : (
              // Hollow Heart SVG
              <svg
                viewBox="0 0 24 24"
                width="28"
                height="28"
                fill="none"
                stroke="#ec4899"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 21s-8-6.28-8-11.24c0-2.67 2.07-4.76 4.84-4.76 1.8 0 3.16 1.14 3.16 1.14s1.36-1.14 3.16-1.14C19.93 5 22 7.09 22 9.76c0 4.96-8 11.24-8 11.24z" />
              </svg>
            )}
          </button>
        </div>
        <div className="flex gap-2 mt-3">
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded transition font-semibold shadow"
          >
            Add to Cart
          </button>
          <Link className="flex-1" to={`/product/${product.id}`}>
            <button className="w-full bg-pink-600 hover:bg-green-700 text-white px-3 py-1 rounded transition font-semibold shadow">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}