# TODO for CategoryMenu and Products Filtering

1. [x] Update App.js: Add dynamic route `/products/:category?/:subcategory?`
2. [x] Update Products.js: Import useParams, useNavigate; use params for category/subcategory; add filter states (search, priceMin, priceMax, selectedFilters); update fetch URL with filters; add search bar in header; pass filters to FilterSidebar; update useEffect deps
3. [x] Update CategoryMenu.js: Import useNavigate; update handleCategoryClick and handleSubcategoryClick to navigate to /products/category/subcategory
4. [x] Update FilterSidebar.js: Add props filters, onFilterChange; add state for search, priceMin, priceMax, selectedFilters; add inputs for search and price; make checkboxes functional
5. [x] Update Navbar.js: Change colors to pink/red theme
6. [x] Update CategoryMenu.js and FilterSidebar.js styles to pink/red theme
7. Test the functionality: Run app, check navigation, filtering, search, styling
