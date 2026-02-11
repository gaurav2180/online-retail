// import React, { useEffect, useState } from "react";
// import {
//   getCartItems,
//   updateCartItem,
//   removeCartItem,
// } from "../features/cart/cartAPI";
// import { useNavigate } from "react-router-dom";
// import { getProductById } from "../features/products/productAPI";

// export const Cart = () => {
//   const userId = "123"; 
//   const [cartItems, setCartItems] = useState([]);
//   const [productsInfo, setProductsInfo] = useState({});
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchAndSetCart();
//     // eslint-disable-next-line
//   }, []);

//   const fetchAndSetCart = async () => {
//     setLoading(true);
//     const items = await getCartItems(userId);
//     setCartItems(items);
//     const info = {};
//     for (const item of items) {
//       info[item.productId] = await getProductById(item.productId);
//     }
//     setProductsInfo(info);
//     setLoading(false);
//   };

//   const handleQuantityChange = async (productId, newQuantity, maxStock) => {
//     if (newQuantity < 1 || newQuantity > maxStock) return;
//     await updateCartItem(productId, newQuantity, userId);
//     fetchAndSetCart();
//   };

//   const handleRemove = async (productId) => {
//     if (window.confirm("Are you sure you want to remove this item?")) {
//       await removeCartItem(productId, userId);
//       fetchAndSetCart();
//     }
//   };

//   const cartTotal =
//     cartItems.reduce((total, item) => {
//       const prod = productsInfo[item.productId];
//       if (!prod) return total;
//       return total + prod.price * item.quantity;
//     }, 0) || 0;

//   return (
//     <div className="max-w-2xl mx-auto mt-12 bg-white shadow rounded-lg p-8">
//       <h2 className="text-2xl font-semibold text-blue-600 mb-4 text-center">Your Cart</h2>
//       {loading ? (
//         <div className="text-center text-gray-500 tracking-wide py-8">
//           Loading...
//         </div>
//       ) : cartItems.length === 0 ? (
//         <div className="text-center text-gray-500 tracking-wide py-8">
//           No Products are Added.
//         </div>
//       ) : (
//         <>
//           {cartItems.map((item) => {
//             const product = productsInfo[item.productId];
//             if (!product) return null;
//             return (
//               <div
//                 key={item.productId}
//                 className="flex items-center border-b py-4 gap-4 relative cursor-pointer group hover:bg-pink-50 transition"
//                 style={{ alignItems: "flex-start" }}
//                 onClick={e => {
//                   if (e.target.tagName !== "BUTTON") {
//                     navigate(`/product/${product.id}`);
//                   }
//                 }}
//               >
//                 <div className="w-24 h-24 flex-shrink-0">
//                   <img
//                     src={product.img || "https://via.placeholder.com/100x120?text=No+Image"}
//                     alt={product.name}
//                     className="w-full h-full object-cover rounded"
//                   />
//                 </div>
//                 <div className="flex-1 ml-4">
//                   <div className="font-semibold text-lg">{product.name}</div>
//                   <div className="text-sm text-gray-700 mb-1">{product.category}</div>
//                   <div className="text-xs text-gray-500 mb-1">{product.description}</div>
//                   {/* Quantity control */}
//                   <div className="flex items-center gap-2 mt-1">
//                     <button
//                       className="border px-2 rounded text-lg font-semibold"
//                       disabled={item.quantity <= 1}
//                       onClick={e => {
//                         e.stopPropagation();
//                         handleQuantityChange(item.productId, item.quantity - 1, product.stock);
//                       }}
//                     >
//                       -
//                     </button>
//                     <span className="px-2">{item.quantity}</span>
//                     <button
//                       className="border px-2 rounded text-lg font-semibold"
//                       disabled={item.quantity >= product.stock}
//                       onClick={e => {
//                         e.stopPropagation();
//                         handleQuantityChange(item.productId, item.quantity + 1, product.stock);
//                       }}
//                     >
//                       +
//                     </button>
//                     <button
//                       className="ml-2 text-red-600 hover:bg-gray-200 rounded-full p-1"
//                       title="Remove"
//                       style={{ fontSize: 20, lineHeight: 1 }}
//                       onClick={e => {
//                         e.stopPropagation();
//                         handleRemove(item.productId);
//                       }}
//                     >
//                       🗑️
//                     </button>
//                   </div>
//                   <div className="text-xs text-gray-500 mt-2">
//                     Max: {product.stock}
//                   </div>
//                 </div>
//                 <div className="w-32 text-right text-gray-900 font-bold text-lg">
//                   ${product.price && (product.price * item.quantity).toFixed(2)}
//                 </div>
//               </div>
//             );
//           })}
//           {/* Cart Total and Checkout */}
//           <div className="flex justify-end mt-6">
//             <div className="text-xl font-semibold mr-10">
//               Total: <span className="text-pink-600">${cartTotal.toFixed(2)}</span>
//             </div>
//             <button
//               className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded text-lg font-bold"
//               onClick={() => navigate('/place-order', { state: { cartTotal } })}
//             >
//               Checkout
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };
import React, { useEffect, useState } from "react";
import {
  getCartItems,
  updateCartItem,
  removeCartItem,
} from "../features/cart/cartAPI";
import { useNavigate } from "react-router-dom";
import { getProductById } from "../features/products/productAPI";

export const Cart = () => {
  const userId = "123"; 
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

  const cartTotal =
    cartItems.reduce((total, item) => {
      const prod = productsInfo[item.productId];
      if (!prod) return total;
      return total + prod.price * item.quantity;
    }, 0) || 0;

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
          <p className="text-gray-600">
            {loading ? 'Loading...' : `${totalItems} item${totalItems !== 1 ? 's' : ''} in your cart`}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Cart Items Section */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-12">
                <div className="flex flex-col items-center justify-center">
                  <svg className="animate-spin h-12 w-12 text-blue-600 mb-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                  </svg>
                  <p className="text-gray-600 font-semibold">Loading your cart...</p>
                </div>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-12">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full mb-6">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth={2}>
                      <circle cx="9" cy="21" r="1"/>
                      <circle cx="20" cy="21" r="1"/>
                      <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h3>
                  <p className="text-gray-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
                  <button
                    onClick={() => navigate('/products')}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
                  >
                    Start Shopping
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => {
                  const product = productsInfo[item.productId];
                  if (!product) return null;
                  return (
                    <div
                      key={item.productId}
                      className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-all group"
                    >
                      <div className="flex gap-6">
                        {/* Product Image */}
                        <div 
                          className="w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden bg-gray-100 cursor-pointer"
                          onClick={() => navigate(`/product/${product.id}`)}
                        >
                          <img
                            src={product.img || "https://via.placeholder.com/150?text=No+Image"}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>

                        {/* Product Info */}
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <div 
                              className="cursor-pointer"
                              onClick={() => navigate(`/product/${product.id}`)}
                            >
                              <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                                {product.name}
                              </h3>
                              <p className="text-sm text-gray-500 capitalize">{product.category}</p>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemove(item.productId);
                              }}
                              className="text-gray-400 hover:text-red-600 transition-colors p-2 hover:bg-red-50 rounded-lg"
                              title="Remove from cart"
                            >
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                                <line x1="10" y1="11" x2="10" y2="17"/>
                                <line x1="14" y1="11" x2="14" y2="17"/>
                              </svg>
                            </button>
                          </div>

                          <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>

                          <div className="flex items-center justify-between">
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-semibold text-gray-700">Qty:</span>
                              <div className="flex items-center bg-gray-100 rounded-lg">
                                <button
                                  className="px-3 py-2 hover:bg-gray-200 rounded-l-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-bold"
                                  disabled={item.quantity <= 1}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleQuantityChange(item.productId, item.quantity - 1, product.stock);
                                  }}
                                >
                                  −
                                </button>
                                <span className="px-4 py-2 font-semibold min-w-[3rem] text-center">{item.quantity}</span>
                                <button
                                  className="px-3 py-2 hover:bg-gray-200 rounded-r-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-bold"
                                  disabled={item.quantity >= product.stock}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleQuantityChange(item.productId, item.quantity + 1, product.stock);
                                  }}
                                >
                                  +
                                </button>
                              </div>
                              <span className="text-xs text-gray-500">
                                (Max: {product.stock})
                              </span>
                            </div>

                            {/* Price */}
                            <div className="text-right">
                              <div className="text-2xl font-bold text-gray-900">
                                ${(product.price * item.quantity).toFixed(2)}
                              </div>
                              {item.quantity > 1 && (
                                <div className="text-xs text-gray-500">
                                  ${product.price.toFixed(2)} each
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          {cartItems.length > 0 && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal ({totalItems} items)</span>
                    <span className="font-semibold">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-semibold text-green-600">FREE</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (estimated)</span>
                    <span className="font-semibold">${(cartTotal * 0.1).toFixed(2)}</span>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900">Total</span>
                      <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        ${(cartTotal + cartTotal * 0.1).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/place-order', { state: { cartTotal } })}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all mb-4 flex items-center justify-center gap-2"
                >
                  Proceed to Checkout
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                <button
                  onClick={() => navigate('/products')}
                  className="w-full bg-white border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all"
                >
                  Continue Shopping
                </button>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth={2}>
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth={2}>
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    <span>Free shipping on all orders</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth={2}>
                      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                      <path d="M9 22V12h6v10"/>
                    </svg>
                    <span>30-day return policy</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
