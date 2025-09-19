// src/pages/Products.js
import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import CategoryMenu from '../components/CategoryMenu';
import { useParams, useNavigate } from 'react-router-dom';

const BASE_URL = "http://localhost:8083/api";

export default function Products() {
  const { category, subcategory } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products with correct endpoint
  useEffect(() => {
    setLoading(true);
    let url = "";
    if(!category || category === 'all') {
      // Fetch all products from all categories
      Promise.all([
        fetch(`${BASE_URL}/women`).then(res => res.json()),
        fetch(`${BASE_URL}/men`).then(res => res.json()),
        fetch(`${BASE_URL}/kids`).then(res => res.json()),
      ]).then(([women, men, kids]) => {
        // Merge with a "category" attached
        let formatted = [];
        women.forEach(p => formatted.push({ ...p, category: 'Women' }));
        men.forEach(p => formatted.push({ ...p, category: 'Men' }));
        kids.forEach(p => formatted.push({ ...p, category: 'Kids' }));
        setProducts(formatted);
        setLoading(false);
      });
    } else if (category && !subcategory) {
      url = `${BASE_URL}/${category}`;
      fetch(url).then(res => res.json()).then(data => {
        setProducts(data.map(p => ({ ...p, category })));
        setLoading(false);
      });
    } else if (category && subcategory) {
      // Filter client-side
      url = `${BASE_URL}/${category}`;
      fetch(url).then(res => res.json()).then(data => {
        const filtered = data.filter(prod =>
          prod.sub_category?.toLowerCase() === subcategory.toLowerCase()
        );
        setProducts(filtered.map(p => ({ ...p, category })));
        setLoading(false);
      });
    }
  }, [category, subcategory]);

  // Group products by sub_category for "All"
  let grouped = {};
  if (!category || category === "all") {
    products.forEach(product => {
      let mainCat = product.category;
      if (!grouped[mainCat]) grouped[mainCat] = [];
      grouped[mainCat].push(product);
    });
  }

  return (
    <div className="flex pt-16 px-6 bg-pink-50 min-h-screen">
      <aside className="sticky top-16 self-start w-48 z-10">
        <CategoryMenu onCategorySelect={(cat, subcat) => {
          if (subcat) {
            window.location.href = `/products/${cat.toLowerCase()}/${subcat.toLowerCase()}`;
          } else {
            window.location.href = `/products/${cat.toLowerCase()}`;
          }
        }} />
      </aside>

      <main className="flex-1 ml-6">
        <div className="mb-4">
          <h1 className="text-2xl font-semibold mb-1">
            {category ? category.charAt(0).toUpperCase() + category.slice(1) : "All"} {subcategory && `> ${subcategory}`}
          </h1>
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : (
          !category || category === "all" ? (
            // Show products grouped by category
            Object.entries(grouped).map(([cat, items]) => (
              <section key={cat} className="mb-8">
                <h2 className="text-xl font-bold text-pink-600 mb-3">{cat}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {items.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            ))
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )
        )}
      </main>
    </div>
  );
}