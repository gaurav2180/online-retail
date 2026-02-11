// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { addToCart } from '../features/cart/cartSlice';
// import { useWishlist } from '../features/wishlist/WishlistContext'; // <-- import the context

// export default function ProductCard({ product }) {
//   const dispatch = useDispatch();
//   const userId = useSelector(state => state.auth.user?.id || "123");
//   const [showPopup, setShowPopup] = useState(false);

//   // Wishlist context
//   const { toggle, isWished } = useWishlist();

//   const handleAddToCart = () => {
//     dispatch(addToCart({ productId: product.id, quantity: 1, userId }));
//     setShowPopup(true);
//     setTimeout(() => setShowPopup(false), 1100);
//   };

//   const handleWishlist = (e) => {
//     e.preventDefault();
//     toggle(product.id);
//   };

//   return (
//     <div className="border rounded-lg shadow-sm p-4 group hover:shadow-md transition-shadow duration-200 bg-white relative">
//       {/* Popup */}
//       {showPopup && (
//         <div className="absolute z-10 left-1/2 -translate-x-1/2 top-1 bg-green-500 text-white text-xs px-4 py-2 rounded shadow font-semibold animate-bounce transition">
//           Added to Cart!
//         </div>
//       )}
//       <div className="relative">
//         <img
//           src={product.img || 'https://via.placeholder.com/300x400?text=No+Image'}
//           alt={product.name}
//           className="w-full h-64 object-cover rounded-lg"
//         />
//       </div>
//       <div className="mt-3">
//         <h3 className="text-lg font-semibold text-gray-900 truncate">{product.name}</h3>
//         <p className="text-sm text-gray-600 truncate">
//           {product.description.slice(0, 80)}{product.description.length > 80 ? '...' : ''}
//         </p>
//         <div className="flex items-center justify-between mt-1 mb-1">
//           <span className="text-blue-600 font-semibold text-base">
//             ${product.price && product.price.toFixed(2)}
//           </span>
//           {/* Heart Toggle - SVG Based */}
//           <button
//             title={isWished(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
//             onClick={handleWishlist}
//             className="ml-2 transition"
//             style={{
//               background: "none",
//               border: "none",
//               outline: "none",
//               width: "32px",
//               height: "32px",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               cursor: "pointer",
//               padding: 0,
//             }}
//           >
//             {isWished(product.id) ? (
//               // Filled Heart SVG
//               <svg
//                 viewBox="0 0 24 24"
//                 width="28"
//                 height="28"
//                 fill="#ec4899"          // Tailwind pink-500
//                 stroke="#ec4899"
//                 strokeWidth="1.5"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               >
//                 <path d="M12 21s-8-6.28-8-11.24c0-2.67 2.07-4.76 4.84-4.76 1.8 0 3.16 1.14 3.16 1.14s1.36-1.14 3.16-1.14C19.93 5 22 7.09 22 9.76c0 4.96-8 11.24-8 11.24z" />
//               </svg>
//             ) : (
//               // Hollow Heart SVG
//               <svg
//                 viewBox="0 0 24 24"
//                 width="28"
//                 height="28"
//                 fill="none"
//                 stroke="#ec4899"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               >
//                 <path d="M12 21s-8-6.28-8-11.24c0-2.67 2.07-4.76 4.84-4.76 1.8 0 3.16 1.14 3.16 1.14s1.36-1.14 3.16-1.14C19.93 5 22 7.09 22 9.76c0 4.96-8 11.24-8 11.24z" />
//               </svg>
//             )}
//           </button>
//         </div>
//         <div className="flex gap-2 mt-3">
//           <button
//             onClick={handleAddToCart}
//             className="flex-1 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded transition font-semibold shadow"
//           >
//             Add to Cart
//           </button>
//           <Link className="flex-1" to={`/product/${product.id}`}>
//             <button className="w-full bg-pink-600 hover:bg-green-700 text-white px-3 py-1 rounded transition font-semibold shadow">
//               View Details
//             </button>
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }



// // src/components/ProductCard.js
// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { addToCart } from '../features/cart/cartSlice';
// import { useWishlist } from '../features/wishlist/WishlistContext';

// export default function ProductCard({ product }) {
//   const dispatch = useDispatch();
//   const userId = useSelector(state => state.auth.user?.id || "123");
//   const [showPopup, setShowPopup] = useState(false);
//   const [imageLoaded, setImageLoaded] = useState(false);

//   // Wishlist context
//   const { toggle, isWished } = useWishlist();

//   const handleAddToCart = () => {
//     dispatch(addToCart({ productId: product.id, quantity: 1, userId }));
//     setShowPopup(true);
//     setTimeout(() => setShowPopup(false), 1100);
//   };

//   const handleWishlist = (e) => {
//     e.preventDefault();
//     toggle(product.id);
//   };

//   return (
//     <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
//       {/* Popup */}
//       {showPopup && (
//         <div className="absolute z-20 left-1/2 -translate-x-1/2 top-2 bg-green-500 text-white text-xs px-4 py-2 rounded-full shadow font-semibold animate-bounce transition">
//           Added to Cart!
//         </div>
//       )}

//       {/* Image */}
//       <div className="relative overflow-hidden bg-gray-50 aspect-[3/4]">
//         <Link to={`/product/${product.id}`}>
//           <img
//             src={product.img || 'https://via.placeholder.com/300x400?text=No+Image'}
//             alt={product.name}
//             onLoad={() => setImageLoaded(true)}
//             className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
//           />
//         </Link>

//         {/* Wishlist heart on image */}
//         <button
//           title={isWished(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
//           onClick={handleWishlist}
//           className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2.5 hover:bg-white transition-all duration-200 shadow-md hover:shadow-lg hover:scale-110"
//           style={{
//             border: "none",
//             outline: "none",
//             cursor: "pointer",
//           }}
//         >
//           {isWished(product.id) ? (
//             // Filled Heart SVG
//             <svg
//               viewBox="0 0 24 24"
//               width="20"
//               height="20"
//               fill="#ec4899"
//               stroke="#ec4899"
//               strokeWidth="1.5"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             >
//               <path d="M12 21s-8-6.28-8-11.24c0-2.67 2.07-4.76 4.84-4.76 1.8 0 3.16 1.14 3.16 1.14s1.36-1.14 3.16-1.14C19.93 5 22 7.09 22 9.76c0 4.96-8 11.24-8 11.24z" />
//             </svg>
//           ) : (
//             // Hollow Heart SVG
//             <svg
//               viewBox="0 0 24 24"
//               width="20"
//               height="20"
//               fill="none"
//               stroke="#374151"
//               strokeWidth="2"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             >
//               <path d="M12 21s-8-6.28-8-11.24c0-2.67 2.07-4.76 4.84-4.76 1.8 0 3.16 1.14 3.16 1.14s1.36-1.14 3.16-1.14C19.93 5 22 7.09 22 9.76c0 4.96-8 11.24-8 11.24z" />
//             </svg>
//           )}
//         </button>
//       </div>

//       {/* Content */}
//       <div className="p-4">
//         <Link to={`/product/${product.id}`}>
//           <h3 className="text-base font-semibold text-gray-900 truncate mb-1 group-hover:text-pink-500 transition-colors">
//             {product.name}
//           </h3>
//         </Link>

//         <p className="text-sm text-gray-600 line-clamp-2 mb-2">
//           {product.description.slice(0, 80)}
//           {product.description.length > 80 ? '...' : ''}
//         </p>

//         <div className="flex items-center justify-between mt-1 mb-3">
//           <span className="text-blue-600 font-semibold text-lg">
//             ${product.price && product.price.toFixed(2)}
//           </span>
//         </div>

//         {/* Buttons row – fixed JSX, no nested button inside Link */}
//         <div className="flex gap-2 mt-2">
//           <button
//             onClick={handleAddToCart}
//             className="flex-1 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-xl transition font-semibold shadow-sm hover:shadow-md text-sm"
//           >
//             Add to Cart
//           </button>

//           <Link
//             to={`/product/${product.id}`}
//             className="flex-1 inline-flex items-center justify-center bg-pink-600 hover:bg-pink-700 text-white px-3 py-2 rounded-xl transition font-semibold shadow-sm hover:shadow-md text-sm"
//           >
//             View Details
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';
import { useWishlist } from '../features/wishlist/WishlistContext';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const userId = useSelector(state => state.auth.user?.id || "123");
  const [showPopup, setShowPopup] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const { toggle, isWished } = useWishlist();

  const handleAddToCart = () => {
    dispatch(addToCart({ productId: product.id, quantity: 1, userId }));
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 1500);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggle(product.id);
  };

  return (
    <div className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200">
      {/* Success Popup */}
      {showPopup && (
        <div className="absolute z-20 left-1/2 -translate-x-1/2 top-4 bg-green-600 text-white text-xs px-5 py-2 rounded-lg shadow-lg font-semibold flex items-center gap-2">
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Added to Cart
        </div>
      )}

      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-50 aspect-[3/4]">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.img || 'https://via.placeholder.com/300x400?text=No+Image'}
            alt={product.name}
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          />
        </Link>
        
        {/* Wishlist Heart */}
        <button
          title={isWished(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
          onClick={handleWishlist}
          className="absolute top-3 right-3 bg-white rounded-full p-2 hover:bg-gray-100 transition-all duration-200 shadow-md"
          style={{ border: "none", outline: "none", cursor: "pointer" }}
        >
          {isWished(product.id) ? (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="#dc2626" stroke="#dc2626" strokeWidth="1.5">
              <path d="M12 21s-8-6.28-8-11.24c0-2.67 2.07-4.76 4.84-4.76 1.8 0 3.16 1.14 3.16 1.14s1.36-1.14 3.16-1.14C19.93 5 22 7.09 22 9.76c0 4.96-8 11.24-8 11.24z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#4b5563" strokeWidth="2">
              <path d="M12 21s-8-6.28-8-11.24c0-2.67 2.07-4.76 4.84-4.76 1.8 0 3.16 1.14 3.16 1.14s1.36-1.14 3.16-1.14C19.93 5 22 7.09 22 9.76c0 4.96-8 11.24-8 11.24z" />
            </svg>
          )}
        </button>

        {/* Optional: Discount Badge */}
        {product.discount && (
          <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
            -{product.discount}%
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="text-base font-semibold text-gray-900 truncate mb-1 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-sm text-gray-600 line-clamp-2 mb-3 leading-relaxed">
          {product.description?.slice(0, 80)}
          {product.description && product.description.length > 80 ? '...' : ''}
        </p>

        {/* Price & Rating */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-gray-900">
              ${product.price && product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          
          {/* Star Rating */}
          {product.rating && (
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4 fill-yellow-400" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
              <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg transition-all duration-200 font-semibold text-sm shadow-sm hover:shadow-md flex items-center justify-center gap-2"
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2}>
              <rect x="4" y="7" width="12" height="10" rx="1.5" />
              <path d="M8 7V5a2 2 0 1 1 4 0v2" />
            </svg>
            Add to Cart
          </button>
          
          <Link 
            to={`/product/${product.id}`}
            className="flex-1 bg-gray-800 hover:bg-gray-900 text-white px-4 py-2.5 rounded-lg transition-all duration-200 font-semibold text-sm shadow-sm hover:shadow-md text-center"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
