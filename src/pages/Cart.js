import React, { useEffect, useState } from "react";
import {
  getCartItems,
  updateCartItem,
  removeCartItem,
} from "../features/cart/cartAPI";
import { useNavigate } from "react-router-dom";
import { getProductById } from "../features/products/productAPI";

export const Cart = () => {
  const userId = "123"; // Use real user ID in production
  const [cartItems, setCartItems] = useState([]);
  const [productsInfo, setProductsInfo] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAndSetCart();
    // eslint-disable-next-line
  }, []);

  const fetchAndSetCart = async () => {
    setLoading(true);
    const items = await getCartItems(userId);
    setCartItems(items);
    const info = {};
    for (const item of items) {
      info[item.productId] = await getProductById(item.productId);
    }
    setProductsInfo(info);
    setLoading(false);
  };

  const handleQuantityChange = async (productId, newQuantity, maxStock) => {
    if (newQuantity < 1 || newQuantity > maxStock) return;
    await updateCartItem(productId, newQuantity, userId);
    fetchAndSetCart();
  };

  const handleRemove = async (productId) => {
    if (window.confirm("Are you sure you want to remove this item?")) {
      await removeCartItem(productId, userId);
      fetchAndSetCart();
    }
  };

  // Calculate total:
  const cartTotal =
    cartItems.reduce((total, item) => {
      const prod = productsInfo[item.productId];
      if (!prod) return total;
      return total + prod.price * item.quantity;
    }, 0) || 0;

  return (
    <div className="max-w-2xl mx-auto mt-12 bg-white shadow rounded-lg p-8">
      <h2 className="text-2xl font-semibold text-blue-600 mb-4 text-center">Your Cart</h2>
      {loading ? (
        <div className="text-center text-gray-500 tracking-wide py-8">
          Loading...
        </div>
      ) : cartItems.length === 0 ? (
        <div className="text-center text-gray-500 tracking-wide py-8">
          No Products are Added.
        </div>
      ) : (
        <>
          {cartItems.map((item) => {
            const product = productsInfo[item.productId];
            if (!product) return null;
            return (
              // Entire row is clickable except for the buttons
              <div
                key={item.productId}
                className="flex items-center border-b py-4 gap-4 relative cursor-pointer group hover:bg-pink-50 transition"
                style={{ alignItems: "flex-start" }}
                onClick={e => {
                  // Don't trigger on button clicks, just for the row itself
                  if (e.target.tagName !== "BUTTON") {
                    navigate(`/product/${product.id}`);
                  }
                }}
              >
                {/* Image */}
                <div className="w-24 h-24 flex-shrink-0">
                  <img
                    src={product.img || "https://via.placeholder.com/100x120?text=No+Image"}
                    alt={product.name}
                    className="w-full h-full object-cover rounded"
                  />
                </div>
                {/* Info */}
                <div className="flex-1 ml-4">
                  <div className="font-semibold text-lg">{product.name}</div>
                  <div className="text-sm text-gray-700 mb-1">{product.category}</div>
                  <div className="text-xs text-gray-500 mb-1">{product.description}</div>
                  {/* Quantity control */}
                  <div className="flex items-center gap-2 mt-1">
                    <button
                      className="border px-2 rounded text-lg font-semibold"
                      disabled={item.quantity <= 1}
                      onClick={e => {
                        e.stopPropagation();
                        handleQuantityChange(item.productId, item.quantity - 1, product.stock);
                      }}
                    >
                      -
                    </button>
                    <span className="px-2">{item.quantity}</span>
                    <button
                      className="border px-2 rounded text-lg font-semibold"
                      disabled={item.quantity >= product.stock}
                      onClick={e => {
                        e.stopPropagation();
                        handleQuantityChange(item.productId, item.quantity + 1, product.stock);
                      }}
                    >
                      +
                    </button>
                    <button
                      className="ml-2 text-red-600 hover:bg-gray-200 rounded-full p-1"
                      title="Remove"
                      style={{ fontSize: 20, lineHeight: 1 }}
                      onClick={e => {
                        e.stopPropagation();
                        handleRemove(item.productId);
                      }}
                    >
                      🗑️
                    </button>
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    Max: {product.stock}
                  </div>
                </div>
                <div className="w-32 text-right text-gray-900 font-bold text-lg">
                  ${product.price && (product.price * item.quantity).toFixed(2)}
                </div>
              </div>
            );
          })}
          {/* Cart Total and Checkout */}
          <div className="flex justify-end mt-6">
            <div className="text-xl font-semibold mr-10">
              Total: <span className="text-pink-600">${cartTotal.toFixed(2)}</span>
            </div>
            <button
              className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded text-lg font-bold"
              onClick={() => navigate('/place-order', { state: { cartTotal } })}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};