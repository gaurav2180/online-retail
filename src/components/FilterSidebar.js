import React, { useState, useEffect } from 'react';

const filtersData = [
  { title: 'Size', options: ['S', 'M', 'L', 'XL', 'XXL'] },
  { title: 'Brand', options: ['Brand A', 'Brand B', 'Brand C', 'Brand D'] },
  { title: 'Discount', options: ['10% or more', '20% or more', '30% or more'] },
  { title: 'Product Label', options: ['Bestseller', 'New Arrival', 'Limited Edition'] },
  { title: 'Launched In', options: ['2023', '2022', '2021', '2020'] },
  { title: 'Material', options: ['Cotton', 'Polyester', 'Leather', 'Silk'] },
  { title: 'Color', options: ['Red', 'Blue', 'Green', 'Black', 'White'] },
];

export default function FilterSidebar({ filters, onFilterChange }) {
  const [localFilters, setLocalFilters] = useState({
    search: filters.search || '',
    priceMin: filters.priceMin || '',
    priceMax: filters.priceMax || '',
    selectedFilters: filters.selectedFilters || {},
  });

  useEffect(() => {
    setLocalFilters({
      search: filters.search || '',
      priceMin: filters.priceMin || '',
      priceMax: filters.priceMax || '',
      selectedFilters: filters.selectedFilters || {},
    });
  }, [filters]);

  const handleCheckboxChange = (title, option) => {
    const selected = localFilters.selectedFilters[title] || [];
    let newSelected;
    if (selected.includes(option)) {
      newSelected = selected.filter((item) => item !== option);
    } else {
      newSelected = [...selected, option];
    }
    const newFilters = {
      ...localFilters,
      selectedFilters: {
        ...localFilters.selectedFilters,
        [title]: newSelected,
      },
    };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handlePriceChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...localFilters, [name]: value };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleSearchChange = (e) => {
    const newFilters = { ...localFilters, search: e.target.value };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    const resetFilters = {
      search: '',
      priceMin: '',
      priceMax: '',
      selectedFilters: {},
    };
    setLocalFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <aside className="w-64 p-4 bg-pink-50 border rounded-md shadow-sm">
      <h2 className="text-xl font-semibold mb-4 text-pink-600">Filters</h2>
      <button
        className="mb-4 px-3 py-1 bg-pink-200 rounded hover:bg-pink-300 transition"
        onClick={handleReset}
      >
        Reset
      </button>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search products..."
          value={localFilters.search}
          onChange={handleSearchChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1 font-semibold text-pink-600">Price Range</label>
        <div className="flex space-x-2">
          <input
            type="number"
            name="priceMin"
            placeholder="Min"
            value={localFilters.priceMin}
            onChange={handlePriceChange}
            className="w-1/2 border rounded px-3 py-2"
          />
          <input
            type="number"
            name="priceMax"
            placeholder="Max"
            value={localFilters.priceMax}
            onChange={handlePriceChange}
            className="w-1/2 border rounded px-3 py-2"
          />
        </div>
      </div>
      <div className="space-y-6">
        {filtersData.map((filter) => (
          <div key={filter.title}>
            <h3 className="font-semibold mb-2 cursor-pointer text-pink-600">{filter.title}</h3>
            <ul className="space-y-1">
              {filter.options.map((option) => (
                <li key={option}>
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="form-checkbox h-4 w-4 text-pink-600"
                      checked={
                        localFilters.selectedFilters[filter.title]
                          ? localFilters.selectedFilters[filter.title].includes(option)
                          : false
                      }
                      onChange={() => handleCheckboxChange(filter.title, option)}
                    />
                    <span className="ml-2 text-pink-800">{option}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}
