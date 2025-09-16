import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import CategoryMenu from '../components/CategoryMenu';
import { Link, useParams, useNavigate } from 'react-router-dom';

const categories = [
  { name: 'Women', emoji: '👩', subcategories: ['Tops', 'Dresses', 'Jeans'] },
  { name: 'Men', emoji: '👨', subcategories: ['Shirts', 'Trousers', 'Jackets'] },
  { name: 'Kids', emoji: '🧒', subcategories: ['Toys', 'Clothing', 'Books'] },
];

export default function Products() {
  const { category, subcategory } = useParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [sortBy, setSortBy] = useState('popularity');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({});

  useEffect(() => {
    if (category && subcategory) {
      const fetchProducts = async () => {
        setLoading(true);
        try {
          const token = localStorage.getItem('token');
          let params = new URLSearchParams();
          if (category) params.append('category', category);
          if (subcategory) params.append('subcategory', subcategory);
          if (search) params.append('search', search);
          if (priceMin) params.append('priceMin', priceMin);
          if (priceMax) params.append('priceMax', priceMax);
          Object.keys(selectedFilters).forEach((key) => {
            if (selectedFilters[key].length > 0) {
              params.append(key, selectedFilters[key].join(','));
            }
          });
          let url = 'http://localhost:8083/api/products';
          if (params.toString()) url += '?' + params.toString();
          const response = await fetch(url, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          if (!response.ok) {
            throw new Error('Failed to fetch products');
          }
          const data = await response.json();
          setProducts(data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };
      fetchProducts();
    }
  }, [category, subcategory, search, priceMin, priceMax, selectedFilters]);

  const handleCategoryClick = (cat) => {
    navigate(`/products/${cat.toLowerCase()}`);
  };

  const handleSubcategoryClick = (cat, subcat) => {
    navigate(`/products/${cat.toLowerCase()}/${subcat.toLowerCase()}`);
  };

  if (!category) {
    // Show categories panel with emojis
    return (
      <div className="pt-16 px-6 bg-pink-50 min-h-screen ml-48">
        <h1 className="text-3xl font-bold mb-6 text-pink-700">Categories</h1>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="bg-white rounded-lg shadow p-6 cursor-pointer hover:shadow-lg transition flex flex-col items-center"
              onClick={() => handleCategoryClick(cat.name)}
            >
              <span className="text-6xl mb-4">{cat.emoji}</span>
              <span className="text-xl font-semibold text-pink-600">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (category && !subcategory) {
    // Show subcategories panel for selected category
    const catObj = categories.find((c) => c.name.toLowerCase() === category.toLowerCase());
    if (!catObj) {
      return <p className="pt-16 px-6 ml-48">Category not found</p>;
    }
    return (
      <div className="pt-16 px-6 bg-pink-50 min-h-screen ml-48">
        <h1 className="text-3xl font-bold mb-6 text-pink-700">{catObj.name} Subcategories</h1>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {catObj.subcategories.map((subcat) => (
            <div
              key={subcat}
              className="bg-white rounded-lg shadow p-6 cursor-pointer hover:shadow-lg transition flex flex-col items-center"
              onClick={() => handleSubcategoryClick(catObj.name, subcat)}
            >
              <span className="text-xl font-semibold text-pink-600">{subcat}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }



  // Sorting logic
  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === 'popularity') {
      return b.popularity - a.popularity;
    } else if (sortBy === 'priceLowToHigh') {
      return a.price - b.price;
    } else if (sortBy === 'priceHighToLow') {
      return b.price - a.price;
    }
    return 0;
  });

  const handleFilterChange = (newFilters) => {
    setSearch(newFilters.search);
    setPriceMin(newFilters.priceMin);
    setPriceMax(newFilters.priceMax);
    setSelectedFilters(newFilters.selectedFilters);
  };

  return (
    <div className="flex pt-16 px-6 bg-pink-50 min-h-screen">
      <aside className="sticky top-16 self-start w-48 z-10">
        <CategoryMenu onCategorySelect={(cat, subcat) => {
          if (subcat) {
            navigate(`/products/${cat.toLowerCase()}/${subcat.toLowerCase()}`);
          } else {
            navigate(`/products/${cat.toLowerCase()}`);
          }
        }} />
      </aside>
      <FilterSidebar filters={{ search, priceMin, priceMax, selectedFilters }} onFilterChange={handleFilterChange} />
      <main className="flex-1 ml-6">
        <div className="mb-4">
          <div className="flex mb-4">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 border rounded px-3 py-2 mr-2"
            />
            <button className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700">Search</button>
          </div>
          <h1 className="text-2xl font-semibold mb-1">{subcategory ? subcategory : category}</h1>
          <p className="text-gray-600 text-sm mb-2">{products.length.toLocaleString()} items</p>
          <nav className="text-sm text-gray-500 mb-4">
            <Link to="/" className="hover:underline">Home</Link> {'>'} <Link to={`/products/${category.toLowerCase()}`} className="hover:underline">{category}</Link> {subcategory && <> {'>'} {subcategory}</>}
          </nav>
          <div className="flex justify-end">
            <label htmlFor="sort" className="mr-2 font-medium">Sort by</label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border rounded px-2 py-1"
            >
              <option value="popularity">Popularity</option>
              <option value="priceLowToHigh">Price: Low to High</option>
              <option value="priceHighToLow">Price: High to Low</option>
            </select>
          </div>
        </div>
        {loading ? (
          <p>Loading products...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}