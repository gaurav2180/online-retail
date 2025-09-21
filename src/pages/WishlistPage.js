import React, { useEffect, useState } from "react";
import { useWishlist } from "../features/wishlist/WishlistContext";
import ProductCard from "../components/ProductCard";
import { fetchAllProducts } from "../features/products/productAPI"; // or the location above

export default function WishlistPage() {
  const { wishlist } = useWishlist();
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    fetchAllProducts().then(setAllProducts);
  }, []);

  const wishedProducts = allProducts.filter(p => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto mt-10 px-4">
      <h2 className="text-3xl font-bold text-pink-700 text-center mb-7">Your Wishlist</h2>
      {wishedProducts.length === 0 && (
        <div className="text-center text-gray-500 py-12 text-lg">No products in your wishlist.</div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishedProducts.map(product =>
          <ProductCard key={product.id} product={product} />
        )}
      </div>
    </div>
  );
}