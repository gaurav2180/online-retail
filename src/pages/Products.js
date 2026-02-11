// // src/pages/Products.js
// import React, { useEffect, useState } from 'react';
// import ProductCard from '../components/ProductCard';
// import CategoryMenu from '../components/CategoryMenu';
// import { useParams, useNavigate } from 'react-router-dom';

// const BASE_URL = "http://localhost:8083/api";

// export default function Products() {
//   const { category, subcategory } = useParams();
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Fetch products with correct endpoint
//   useEffect(() => {
//     setLoading(true);
//     let url = "";
//     if(!category || category === 'all') {
//       // Fetch all products from all categories
//       Promise.all([
//         fetch(`${BASE_URL}/women`).then(res => res.json()),
//         fetch(`${BASE_URL}/men`).then(res => res.json()),
//         fetch(`${BASE_URL}/kids`).then(res => res.json()),
//       ]).then(([women, men, kids]) => {
//         // Merge with a "category" attached
//         let formatted = [];
//         women.forEach(p => formatted.push({ ...p, category: 'Women' }));
//         men.forEach(p => formatted.push({ ...p, category: 'Men' }));
//         kids.forEach(p => formatted.push({ ...p, category: 'Kids' }));
//         setProducts(formatted);
//         setLoading(false);
//       });
//     } else if (category && !subcategory) {
//       url = `${BASE_URL}/${category}`;
//       fetch(url).then(res => res.json()).then(data => {
//         setProducts(data.map(p => ({ ...p, category })));
//         setLoading(false);
//       });
//     } else if (category && subcategory) {
//       // Filter client-side
//       url = `${BASE_URL}/${category}`;
//       fetch(url).then(res => res.json()).then(data => {
//         const filtered = data.filter(prod =>
//           prod.sub_category?.toLowerCase() === subcategory.toLowerCase()
//         );
//         setProducts(filtered.map(p => ({ ...p, category })));
//         setLoading(false);
//       });
//     }
//   }, [category, subcategory]);

//   // Group products by sub_category for "All"
//   let grouped = {};
//   if (!category || category === "all") {
//     products.forEach(product => {
//       let mainCat = product.category;
//       if (!grouped[mainCat]) grouped[mainCat] = [];
//       grouped[mainCat].push(product);
//     });
//   }

//   return (
//     <div className="flex pt-16 px-6 bg-pink-50 min-h-screen">
//       <aside className="sticky top-16 self-start w-48 z-10">
//         <CategoryMenu onCategorySelect={(cat, subcat) => {
//           if (subcat) {
//             window.location.href = `/products/${cat.toLowerCase()}/${subcat.toLowerCase()}`;
//           } else {
//             window.location.href = `/products/${cat.toLowerCase()}`;
//           }
//         }} />
//       </aside>

//       <main className="flex-1 ml-6">
//         <div className="mb-4">
//           <h1 className="text-2xl font-semibold mb-1">
//             {category ? category.charAt(0).toUpperCase() + category.slice(1) : "All"} {subcategory && `> ${subcategory}`}
//           </h1>
//         </div>

//         {loading ? (
//           <p>Loading products...</p>
//         ) : (
//           !category || category === "all" ? (
//             // Show products grouped by category
//             Object.entries(grouped).map(([cat, items]) => (
//               <section key={cat} className="mb-8">
//                 <h2 className="text-xl font-bold text-pink-600 mb-3">{cat}</h2>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//                   {items.map(product => (
//                     <ProductCard key={product.id} product={product} />
//                   ))}
//                 </div>
//               </section>
//             ))
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//               {products.map(product => (
//                 <ProductCard key={product.id} product={product} />
//               ))}
//             </div>
//           )
//         )}
//       </main>
//     </div>
//   );
// }

import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { useParams } from 'react-router-dom';

const BASE_URL = "http://localhost:8083/api";

export default function Products() {
  const { category, subcategory } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    setLoading(true);
    let url = "";
    if(!category || category === 'all') {
      Promise.all([
        fetch(`${BASE_URL}/women`).then(res => res.json()),
        fetch(`${BASE_URL}/men`).then(res => res.json()),
        fetch(`${BASE_URL}/kids`).then(res => res.json()),
      ]).then(([women, men, kids]) => {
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

  let grouped = {};
  if (!category || category === "all") {
    products.forEach(product => {
      let mainCat = product.category;
      if (!grouped[mainCat]) grouped[mainCat] = [];
      grouped[mainCat].push(product);
    });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 px-8 py-6">
      
      {/* Header Section */}
      <div className="mb-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M6 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <a href="/products" className="hover:text-blue-600 transition-colors">Products</a>
          {category && category !== 'all' && (
            <>
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M6 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="font-semibold text-gray-900 capitalize">{category}</span>
            </>
          )}
          {subcategory && (
            <>
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M6 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="font-semibold text-gray-900 capitalize">{subcategory}</span>
            </>
          )}
        </div>

        {/* Title & Count */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {category && category !== 'all' 
                ? category.charAt(0).toUpperCase() + category.slice(1) 
                : "All Products"}
              {subcategory && (
                <span className="text-blue-600"> / {subcategory.charAt(0).toUpperCase() + subcategory.slice(1)}</span>
              )}
            </h1>
            <p className="text-gray-600">
              {loading ? 'Loading...' : `${products.length} products found`}
            </p>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-4">
            <div className="flex bg-white rounded-lg shadow-sm border border-gray-200 p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-all ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <rect x="3" y="3" width="7" height="7" rx="1"/>
                  <rect x="14" y="3" width="7" height="7" rx="1"/>
                  <rect x="3" y="14" width="7" height="7" rx="1"/>
                  <rect x="14" y="14" width="7" height="7" rx="1"/>
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded transition-all ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <line x1="4" y1="6" x2="20" y2="6"/>
                  <line x1="4" y1="12" x2="20" y2="12"/>
                  <line x1="4" y1="18" x2="20" y2="18"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Filters & Sort */}
        <div className="flex flex-wrap items-center gap-4 bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-700">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
            >
              <option value="default">Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest First</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>

          <div className="flex gap-2 ml-auto">
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <line x1="4" y1="21" x2="4" y2="14"/>
                <line x1="4" y1="10" x2="4" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="12"/>
                <line x1="12" y1="8" x2="12" y2="3"/>
                <line x1="20" y1="21" x2="20" y2="16"/>
                <line x1="20" y1="12" x2="20" y2="3"/>
                <line x1="1" y1="14" x2="7" y2="14"/>
                <line x1="9" y1="8" x2="15" y2="8"/>
                <line x1="17" y1="16" x2="23" y2="16"/>
              </svg>
              Filter
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all">
              Apply
            </button>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <svg className="animate-spin h-12 w-12 text-blue-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
            </svg>
            <p className="text-gray-600 font-semibold">Loading products...</p>
          </div>
        </div>
      ) : (
        !category || category === "all" ? (
          <div className="space-y-12">
            {Object.entries(grouped).map(([cat, items]) => (
              <section key={cat}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    {cat} Collection
                  </h2>
                  <a 
                    href={`/products/${cat.toLowerCase()}`}
                    className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-1 group"
                  >
                    View All
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="group-hover:translate-x-1 transition-transform">
                      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </div>
                <div className={`grid gap-6 ${
                  viewMode === 'grid' 
                    ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4' 
                    : 'grid-cols-1'
                }`}>
                  {items.slice(0, 8).map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4' 
              : 'grid-cols-1'
          }`}>
            {products.length > 0 ? (
              products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-4">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth={2}>
                    <circle cx="11" cy="11" r="8"/>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters or browse other categories</p>
                <a href="/products" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all">
                  Browse All Products
                </a>
              </div>
            )}
          </div>
        )
      )}
    </div>
  );
}
