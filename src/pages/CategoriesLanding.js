import React from 'react';
import { useNavigate } from 'react-router-dom';

const categories = [
  { name: 'Women', emoji: '👩', subcategories: ['Tops', 'Dresses', 'Jeans'] },
  { name: 'Men', emoji: '👨', subcategories: ['Shirts', 'Trousers', 'Jackets'] },
  { name: 'Kids', emoji: '🧒', subcategories: ['Toys', 'Clothing', 'Books'] },
];

export default function CategoriesLanding() {
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    navigate('/products/' + category.toLowerCase());
  };

  const handleSubcategoryClick = (category, subcategory) => {
    navigate('/products/' + category.toLowerCase() + '/' + subcategory.toLowerCase());
  };

  return (
    <div className="pt-16 px-6 bg-pink-50 min-h-screen ml-48">
      <h1 className="text-3xl font-bold mb-6 text-pink-700">Shop by Category</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div key={cat.name} className="bg-white rounded-lg shadow p-6">
            <div
              className="cursor-pointer hover:shadow-lg transition flex flex-col items-center"
              onClick={() => handleCategoryClick(cat.name)}
            >
              <span className="text-6xl mb-4">{cat.emoji}</span>
              <span className="text-xl font-semibold text-pink-600">{cat.name}</span>
            </div>
            {cat.subcategories && (
              <ul className="mt-4 space-y-1 text-pink-600 font-semibold cursor-pointer">
                {cat.subcategories.map((subcat) => (
                  <li
                    key={subcat}
                    onClick={() => handleSubcategoryClick(cat.name, subcat)}
                    className="hover:underline"
                  >
                    {subcat}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
