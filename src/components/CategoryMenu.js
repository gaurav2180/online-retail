// src/components/CategoryMenu.js
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { fetchWomenCategories, fetchMenCategories, fetchKidsCategories } from "../features/categories/categorySlice";

export default function CategoryMenu({ onCategorySelect }) {
  const dispatch = useDispatch();
  const { women, men, kids } = useSelector(state => state.categories);
  const [hovered, setHovered] = useState(null);

  // Fetch categories on mount
  useEffect(() => {
    dispatch(fetchWomenCategories());
    dispatch(fetchMenCategories());
    dispatch(fetchKidsCategories());
  }, [dispatch]);

  const menu = [
    { key: 'women', label: 'Women', categories: women },
    { key: 'men', label: 'Men', categories: men },
    { key: 'kids', label: 'Kids', categories: kids },
  ];

  return (
    <nav>
      <ul className="flex flex-col gap-2 font-semibold text-pink-600">
        {menu.map((cat) => (
          <li
            key={cat.key}
            className="relative"
            onMouseEnter={() => setHovered(cat.key)}
            onMouseLeave={() => setHovered(null)}
          >
            <button onClick={() => onCategorySelect(cat.label, null)} className="hover:text-pink-800">{cat.label}</button>
            {hovered === cat.key && cat.categories.length > 0 &&
              <ul className="ml-2 mt-1 bg-white border border-gray-200 shadow rounded absolute z-50 w-40">
                {cat.categories.map(subcat => (
                  <li
                    key={subcat.id}
                    className="py-1 px-3 hover:bg-pink-50 hover:text-pink-700 cursor-pointer"
                    onClick={() => onCategorySelect(cat.label, subcat.name)}
                  >
                    {subcat.name}
                  </li>
                ))}
              </ul>
            }
          </li>
        ))}
      </ul>
    </nav>
  );
}