import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useWishlist } from '../features/wishlist/WishlistContext'; // make sure the path is correct

const BASE_URL = "http://localhost:8083/api";
const CART_URL = "http://localhost:8010/api";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // Wishlist context
  const { toggle, isWished } = useWishlist();

  useEffect(() => {
    Promise.all([
      fetch(`${BASE_URL}/women/${id}`).then(res => res.ok ? res.json() : null).catch(() => null),
      fetch(`${BASE_URL}/men/${id}`).then(res => res.ok ? res.json() : null).catch(() => null),
      fetch(`${BASE_URL}/kids/${id}`).then(res => res.ok ? res.json() : null).catch(() => null),
    ]).then(([womenP, menP, kidsP]) => {
      setProduct(womenP || menP || kidsP);
    });
  }, [id]);

  if (!product) return <div className="p-8 pt-20">Loading...</div>;

  const handleDecrease = () => setQuantity(q => Math.max(1, q - 1));
  const handleIncrease = () => setQuantity(q => Math.min(product.stock, q + 1));
  const handleAddToCart = async () => {
    const userId = "123"; // Replace with auth state in real apps!
    try {
      const resp = await fetch(`${CART_URL}/cart/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-User-Id": userId,
        },
        body: JSON.stringify({ productId: product.id, quantity })
      });
      if (resp.ok) {
        alert(`Added ${quantity} to cart!`);
      } else {
        alert("Add to cart failed");
      }
    } catch (err) {
      alert("Add to cart failed: " + err.message);
    }
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggle(product.id);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded shadow p-8 mt-10">
      <div className="flex flex-col md:flex-row gap-8">
        <img
          src={product.img || 'https://via.placeholder.com/300x400?text=No+Image'}
          alt={product.name}
          className="w-full md:w-80 h-80 object-cover rounded"
        />
        <div>
          {/* --- Product Name and Wishlist Heart --- */}
          <div className="flex items-center gap-2 mb-2">
            <h2 className="text-3xl font-bold text-pink-700">{product.name}</h2>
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
          <p className="text-lg font-semibold text-gray-900 mb-2">
            ${product.price && product.price.toFixed(2)}
          </p>
          <div className="text-gray-500 mb-4">Category: {product.category}</div>
          <div className="text-gray-700 mb-4">{product.description}</div>
          <div className="mb-4">
            <span className="font-medium">Stock:</span> {product.stock > 0 ? product.stock : "Out of Stock"}
          </div>
          {/* ---- QUANTITY SELECTOR ---- */}
          {product.stock > 0 && (
            <div className="flex items-center mb-4 gap-2">
              <button
                className="bg-gray-200 text-xl px-3 rounded"
                onClick={handleDecrease}
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="px-3">{quantity}</span>
              <button
                className="bg-gray-200 text-xl px-3 rounded"
                onClick={handleIncrease}
                disabled={quantity >= product.stock}
              >
                +
              </button>
              <span className="text-gray-600 text-sm ml-2">Max: {product.stock}</span>
            </div>
          )}
          {/* ---- BUTTONS ---- */}
          <div className="flex gap-3">
            <button
              className="bg-green-600 text-white px-5 py-2 rounded hover:bg-green-700 transition"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              Add to Cart
            </button>
            <button className="bg-pink-600 text-white px-5 py-2 rounded hover:bg-pink-700 transition">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}