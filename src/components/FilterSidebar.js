// import React, { useState, useEffect } from 'react';

// const filtersData = [
//   { title: 'Size', options: ['S', 'M', 'L', 'XL', 'XXL'] },
//   { title: 'Brand', options: ['Brand A', 'Brand B', 'Brand C', 'Brand D'] },
//   { title: 'Discount', options: ['10% or more', '20% or more', '30% or more'] },
//   { title: 'Product Label', options: ['Bestseller', 'New Arrival', 'Limited Edition'] },
//   { title: 'Launched In', options: ['2023', '2022', '2021', '2020'] },
//   { title: 'Material', options: ['Cotton', 'Polyester', 'Leather', 'Silk'] },
//   { title: 'Color', options: ['Red', 'Blue', 'Green', 'Black', 'White'] },
// ];

// export default function FilterSidebar({ filters, onFilterChange }) {
//   const [localFilters, setLocalFilters] = useState({
//     search: filters.search || '',
//     priceMin: filters.priceMin || '',
//     priceMax: filters.priceMax || '',
//     selectedFilters: filters.selectedFilters || {},
//   });

//   useEffect(() => {
//     setLocalFilters({
//       search: filters.search || '',
//       priceMin: filters.priceMin || '',
//       priceMax: filters.priceMax || '',
//       selectedFilters: filters.selectedFilters || {},
//     });
//   }, [filters]);

//   const handleCheckboxChange = (title, option) => {
//     const selected = localFilters.selectedFilters[title] || [];
//     let newSelected;
//     if (selected.includes(option)) {
//       newSelected = selected.filter((item) => item !== option);
//     } else {
//       newSelected = [...selected, option];
//     }
//     const newFilters = {
//       ...localFilters,
//       selectedFilters: {
//         ...localFilters.selectedFilters,
//         [title]: newSelected,
//       },
//     };
//     setLocalFilters(newFilters);
//     onFilterChange(newFilters);
//   };

//   const handlePriceChange = (e) => {
//     const { name, value } = e.target;
//     const newFilters = { ...localFilters, [name]: value };
//     setLocalFilters(newFilters);
//     onFilterChange(newFilters);
//   };

//   const handleSearchChange = (e) => {
//     const newFilters = { ...localFilters, search: e.target.value };
//     setLocalFilters(newFilters);
//     onFilterChange(newFilters);
//   };

//   const handleReset = () => {
//     const resetFilters = {
//       search: '',
//       priceMin: '',
//       priceMax: '',
//       selectedFilters: {},
//     };
//     setLocalFilters(resetFilters);
//     onFilterChange(resetFilters);
//   };

//   return (
//     <aside className="w-64 p-4 bg-pink-50 border rounded-md shadow-sm">
//       <h2 className="text-xl font-semibold mb-4 text-pink-600">Filters</h2>
//       <button
//         className="mb-4 px-3 py-1 bg-pink-200 rounded hover:bg-pink-300 transition"
//         onClick={handleReset}
//       >
//         Reset
//       </button>
//       <div className="mb-4">
//         <input
//           type="text"
//           placeholder="Search products..."
//           value={localFilters.search}
//           onChange={handleSearchChange}
//           className="w-full border rounded px-3 py-2"
//         />
//       </div>
//       <div className="mb-4">
//         <label className="block mb-1 font-semibold text-pink-600">Price Range</label>
//         <div className="flex space-x-2">
//           <input
//             type="number"
//             name="priceMin"
//             placeholder="Min"
//             value={localFilters.priceMin}
//             onChange={handlePriceChange}
//             className="w-1/2 border rounded px-3 py-2"
//           />
//           <input
//             type="number"
//             name="priceMax"
//             placeholder="Max"
//             value={localFilters.priceMax}
//             onChange={handlePriceChange}
//             className="w-1/2 border rounded px-3 py-2"
//           />
//         </div>
//       </div>
//       <div className="space-y-6">
//         {filtersData.map((filter) => (
//           <div key={filter.title}>
//             <h3 className="font-semibold mb-2 cursor-pointer text-pink-600">{filter.title}</h3>
//             <ul className="space-y-1">
//               {filter.options.map((option) => (
//                 <li key={option}>
//                   <label className="inline-flex items-center cursor-pointer">
//                     <input
//                       type="checkbox"
//                       className="form-checkbox h-4 w-4 text-pink-600"
//                       checked={
//                         localFilters.selectedFilters[filter.title]
//                           ? localFilters.selectedFilters[filter.title].includes(option)
//                           : false
//                       }
//                       onChange={() => handleCheckboxChange(filter.title, option)}
//                     />
//                     <span className="ml-2 text-pink-800">{option}</span>
//                   </label>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         ))}
//       </div>
//     </aside>
//   );
// }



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

  const [expandedSections, setExpandedSections] = useState(['Size', 'Brand']); // Default expanded

  useEffect(() => {
    setLocalFilters({
      search: filters.search || '',
      priceMin: filters.priceMin || '',
      priceMax: filters.priceMax || '',
      selectedFilters: filters.selectedFilters || {},
    });
  }, [filters]);

  const toggleSection = (title) => {
    setExpandedSections(prev =>
      prev.includes(title) ? prev.filter(t => t !== title) : [...prev, title]
    );
  };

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

  const getSelectedCount = () => {
    return Object.values(localFilters.selectedFilters).flat().length;
  };

  return (
    <aside className="w-72 bg-white border border-gray-200 rounded-2xl shadow-sm sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto">
      {/* Header */}
      <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-pink-50 to-rose-50 rounded-t-2xl">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
            </svg>
            Filters
          </h2>
          {getSelectedCount() > 0 && (
            <span className="bg-pink-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
              {getSelectedCount()}
            </span>
          )}
        </div>
        <button
          onClick={handleReset}
          className="w-full bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 shadow-sm hover:shadow"
        >
          Reset All Filters
        </button>
      </div>

      <div className="p-5 space-y-5">
        {/* Search */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Search Products</label>
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              value={localFilters.search}
              onChange={handleSearchChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-pink-200 focus:border-pink-300 outline-none transition-all"
            />
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="8" cy="8" r="7" />
              <path d="M14 14l5 5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Price Range</label>
          <div className="flex gap-3">
            <input
              type="number"
              name="priceMin"
              placeholder="Min"
              value={localFilters.priceMin}
              onChange={handlePriceChange}
              className="w-1/2 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-pink-200 focus:border-pink-300 outline-none transition-all"
            />
            <input
              type="number"
              name="priceMax"
              placeholder="Max"
              value={localFilters.priceMax}
              onChange={handlePriceChange}
              className="w-1/2 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-pink-200 focus:border-pink-300 outline-none transition-all"
            />
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200"></div>

        {/* Filter Sections */}
        <div className="space-y-4">
          {filtersData.map((filter) => {
            const isExpanded = expandedSections.includes(filter.title);
            const selectedCount = (localFilters.selectedFilters[filter.title] || []).length;
            
            return (
              <div key={filter.title} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleSection(filter.title)}
                  className="w-full flex items-center justify-between p-3.5 hover:bg-gray-50 transition-colors"
                >
                  <span className="font-bold text-sm text-gray-800 flex items-center gap-2">
                    {filter.title}
                    {selectedCount > 0 && (
                      <span className="bg-pink-100 text-pink-600 text-xs font-bold px-2 py-0.5 rounded-full">
                        {selectedCount}
                      </span>
                    )}
                  </span>
                  <svg
                    className={`w-5 h-5 text-gray-600 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                
                {isExpanded && (
                  <div className="px-3.5 pb-3.5 space-y-2 max-h-48 overflow-y-auto">
                    {filter.options.map((option) => (
                      <label
                        key={option}
                        className="flex items-center gap-3 cursor-pointer hover:bg-pink-50 p-2 rounded-lg transition-colors group"
                      >
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-pink-500 border-gray-300 rounded focus:ring-2 focus:ring-pink-200 cursor-pointer"
                          checked={
                            localFilters.selectedFilters[filter.title]
                              ? localFilters.selectedFilters[filter.title].includes(option)
                              : false
                          }
                          onChange={() => handleCheckboxChange(filter.title, option)}
                        />
                        <span className="text-sm text-gray-700 group-hover:text-pink-600 transition-colors">
                          {option}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
