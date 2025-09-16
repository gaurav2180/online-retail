import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CategoryMenu() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Hardcoded categories and subcategories as per user request
  const categories = [];
  const subcategories = {};

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    navigate(`/products/${category.toLowerCase()}`);
  };

  const handleSubcategoryClick = (subcategory) => {
    if (selectedCategory) {
      navigate(`/products/${selectedCategory.toLowerCase()}/${subcategory.toLowerCase()}`);
    }
  };

  return (
    <nav>
      <ul className="flex space-x-6 font-semibold text-pink-600">
        {categories.map((category) => (
          <li key={category}>
            <button
              className={`hover:text-pink-800 ${selectedCategory === category ? 'underline' : ''}`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
