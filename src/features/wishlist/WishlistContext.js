// import React, { createContext, useContext, useEffect, useState } from "react";

// // Context
// const WishlistContext = createContext();

// export function WishlistProvider({ children }) {
//   const [wishlist, setWishlist] = useState(() =>
//     JSON.parse(localStorage.getItem("wishlist") || "[]")
//   );

//   // Keep localStorage in sync
//   useEffect(() => {
//     localStorage.setItem("wishlist", JSON.stringify(wishlist));
//   }, [wishlist]);

//   // Helper methods
//   const add = (id) => setWishlist((prev) => prev.includes(id) ? prev : [...prev, id]);
//   const remove = (id) => setWishlist((prev) => prev.filter(x => x !== id));
//   const toggle = (id) => setWishlist((prev) =>
//     prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
//   );
//   const isWished = (id) => wishlist.includes(id);

//   return (
//     <WishlistContext.Provider value={{ wishlist, add, remove, toggle, isWished }}>
//       {children}
//     </WishlistContext.Provider>
//   );
// }

// export function useWishlist() {
//   return useContext(WishlistContext);
// }

import React, { createContext, useContext, useEffect, useState } from "react";

// Context
const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() =>
    JSON.parse(localStorage.getItem("wishlist") || "[]")
  );

  // Keep localStorage in sync
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Helper methods
  const add = (id) => setWishlist((prev) => prev.includes(id) ? prev : [...prev, id]);
  const remove = (id) => setWishlist((prev) => prev.filter(x => x !== id));
  const toggle = (id) => setWishlist((prev) =>
    prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
  );
  const isWished = (id) => wishlist.includes(id);

  return (
    <WishlistContext.Provider value={{ wishlist, add, remove, toggle, isWished }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
