import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWomenCategories, fetchMenCategories, fetchKidsCategories } from '../features/categories/categorySlice';

const emojiMap = {
  Women: '👩',
  Men: '👨',
  Kids: '🧒',
};

export default function CategoriesLanding() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { women, men, kids, status } = useSelector((state) => state.categories);

  useEffect(() => {
    dispatch(fetchWomenCategories());
    dispatch(fetchMenCategories());
    dispatch(fetchKidsCategories());
  }, [dispatch]);

  const categories = [
    ...women.map(cat => ({ ...cat, type: 'women' })),
    ...men.map(cat => ({ ...cat, type: 'men' })),
    ...kids.map(cat => ({ ...cat, type: 'kids' })),
  ];

  // Debug: Log categories to verify data
  console.log('Categories:', categories);

  const handleCategoryClick = (category) => {
    if (!category || !category.name) return;
    navigate('/products/' + category.name.toLowerCase());
  };

  const handleSubcategoryClick = (category, subcategory) => {
    navigate('/products/' + category.name.toLowerCase() + '/' + subcategory.name.toLowerCase());
  };

  if (status === 'loading') return <div>Loading...</div>;

  return (
    <div className="pt-16 px-6 bg-pink-50 min-h-screen ml-48">
      <h1 className="text-3xl font-bold mb-6 text-pink-700">Shop by Category</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {categories.length === 0 ? (
          <p>No categories available.</p>
        ) : (
          categories.map((cat) => (
            <div key={cat.id} className="bg-white rounded-lg shadow p-6">
              <div
                className="cursor-pointer hover:shadow-lg transition flex flex-col items-center"
                onClick={() => handleCategoryClick(cat)}
              >
                <span className="text-6xl mb-4">{emojiMap[cat.name] || '📦'}</span>
                <span className="text-xl font-semibold text-pink-600">{cat.name}</span>
              </div>
              {cat.subcategories && cat.subcategories.length > 0 && (
                <ul className="mt-4 space-y-1 text-pink-600 font-semibold cursor-pointer">
                  {cat.subcategories.map((subcat) => (
                    <li
                      key={subcat.id}
                      onClick={() => handleSubcategoryClick(cat, subcat)}
                      className="hover:underline"
                    >
                      {subcat.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
