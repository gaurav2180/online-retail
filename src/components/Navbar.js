// import { NAV_MENU } from "../constants/navbarMenu";
// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import ProfileDropdown from './ProfileDropdown';
// import { useSelector, useDispatch } from "react-redux";
// import { fetchWomenCategories, fetchMenCategories, fetchKidsCategories } from "../features/categories/categorySlice";
// // Dummy SVG icons (Add your own or use react-icons)
// const ProfileIcon = () => (
//   <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth={1.5}>
//     <circle cx="11" cy="7" r="4" />
//     <path d="M4 18c0-3 4-4 7-4s7 1 7 4" />
//   </svg>
// );
// const HeartIcon = () => (
//   <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth={1.5}>
//     <path d="M11 19s-7-4.5-7-9A5 5 0 0 1 11 5a5 5 0 0 1 7 5c0 4.5-7 9-7 9z" />
//   </svg>
// );
// const BagIcon = () => (
//   <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth={1.5}>
//     <rect x="5" y="8" width="12" height="9" rx="2" />
//     <path d="M9 8V6a2 2 0 1 1 4 0v2" />
//   </svg>
// );

// // Dummy logo
// const Logo = () => (
//   <img src="https://www.clipartmax.com/png/middle/126-1260911_logo-logo.png" alt="Logo" className="h-12 w-30" />
// );


// // Icon Components as before...

// export default function Navbar() {
//   const [hoveredCategory, setHoveredCategory] = useState(null);
//   const [profileHovered, setProfileHovered] = useState(false);

//   const dispatch = useDispatch();
//   const token = useSelector((state) => state.auth.token);
//   const isLoggedIn = Boolean(token);
//   const womenCategories = useSelector(state => state.categories.women);
//   const menCategories = useSelector(state => state.categories.men);
//   const kidsCategories = useSelector(state => state.categories.kids);

//   // Initial fetch
//   useEffect(() => {
//     dispatch(fetchWomenCategories());
//     dispatch(fetchMenCategories());
//     dispatch(fetchKidsCategories());
//   }, [dispatch]);

//   // Helper for menu
//   const navCategories = [
//     { key: "all", label: "ALL", link: "/products" },
//     { key: "men", label: "MEN", link: "/products/men", categories: menCategories },
//     { key: "women", label: "WOMEN", link: "/products/women", categories: womenCategories },
//     { key: "kids", label: "KIDS", link: "/products/kids", categories: kidsCategories },
//     { key: "genz", label: "GENZ", link: "#" },
//     { key: "studio", label: "STUDIO", isNew: true, link: "#" },
//   ];

//   return (
//     <nav className="bg-white shadow-navbar border-b border-gray-200 sticky top-0 z-50">
//       <div className="w-full flex items-center py-4 px-8">
//         <Link to="/" className="mr-2">
//           <img src="https://cdn4.iconfinder.com/data/icons/logos-and-brands/512/354_Myntra_logo-512.png" alt="Logo" className="h-10 w-auto" />
//         </Link>
//         <div className="flex items-center gap-8 relative">
//           <Link to="/home"
//             className="font-semibold text-base tracking-wide text-gray-800 hover:text-pink-600 px-1 py-2 border-b-2 border-transparent">
//             HOME
//           </Link>
//           {navCategories.map((cat) => (
//             <div
//               key={cat.key}
//               onMouseEnter={() => setHoveredCategory(cat.key)}
//               onMouseLeave={() => setHoveredCategory(null)}
//               className="relative"
//             >
//               <Link
//                 to={cat.link}
//                 className={`font-semibold text-base tracking-wide text-gray-800 hover:text-pink-600 px-1 py-2 border-b-2 transition-all outline-none ${hoveredCategory === cat.key ? "border-pink-600" : "border-transparent"}`}
//               >
//                 {cat.label}
//                 {cat.isNew && <sup className="text-pink-500 ml-1 text-xs font-bold">NEW</sup>}
//               </Link>
//               {cat.categories && hoveredCategory === cat.key && cat.categories.length > 0 && (
//                 <div className="absolute left-0 top-full mt-1 z-40 bg-white border border-gray-200 shadow-lg p-4 min-w-[260px]">
//                   <ul>
//                     {cat.categories.map(sub => (
//                       <li key={sub.id} className="text-gray-700 hover:text-pink-600 py-1 px-2 rounded cursor-pointer"
//                         onClick={() => window.location.href = `/products/${cat.key}/${sub.name.toLowerCase()}`}>
//                         {sub.name}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//         <div className="ml-12 flex-1 flex justify-center">
//           <div className="w-[380px] bg-gray-50 border border-gray-200 flex items-center gap-2 px-3 py-2 rounded focus-within:ring-2 ring-pink-200 transition-all">
//             <svg width="18" height="18" fill="none" stroke="gray" strokeWidth={2}><circle cx="8" cy="8" r="7" /><path d="M14 14L11 11" /></svg>
//             <input
//               type="text"
//               placeholder="Search for products, brands and more"
//               className="bg-transparent outline-none text-gray-700 w-full text-[14px]"
//             />
//           </div>
//         </div>
//         <div className="ml-12 flex items-center gap-7 relative">
//           <div
//             className="group flex flex-col items-center cursor-pointer hover:text-pink-600 transition relative"
//             onMouseEnter={() => setProfileHovered(true)}
//             onMouseLeave={() => setProfileHovered(false)}
//             tabIndex={0}
//           >
//             <ProfileIcon />
//             <span className="text-[13px] mt-1 font-medium group-hover:text-pink-600">Profile</span>
//             <ProfileDropdown show={profileHovered} onHide={() => setProfileHovered(false)} isLoggedIn={isLoggedIn} />
//           </div>
//           <Link to="/wishlist" className="group flex flex-col items-center hover:text-pink-600 transition">
//             <HeartIcon />
//             <span className="text-[13px] mt-1 font-medium group-hover:text-pink-600">Wishlist</span>
//           </Link>
//           <Link to="/cart" className="group flex flex-col items-center hover:text-pink-600 transition">
//             <BagIcon />
//             <span className="text-[13px] mt-1 font-medium group-hover:text-pink-600">Bag</span>
//           </Link>
//         </div>
//       </div>
//     </nav>
//   );
// }
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ProfileDropdown from './ProfileDropdown';
import { useSelector, useDispatch } from "react-redux";
import { fetchWomenCategories, fetchMenCategories, fetchKidsCategories } from "../features/categories/categorySlice";

const ProfileIcon = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 5-6 8-6s8 2 8 6" />
  </svg>
);

const HeartIcon = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 21s-8-5-8-10a6 6 0 0 1 9-5 6 6 0 0 1 9 5c0 5-8 10-8 10z" />
  </svg>
);

const BagIcon = ({ count }) => (
  <div className="relative">
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="8" width="14" height="11" rx="2" />
      <path d="M9 8V6a3 3 0 1 1 6 0v2" />
    </svg>
    {count > 0 && (
      <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center">
        {count}
      </span>
    )}
  </div>
);

const SearchIcon = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
    <circle cx="9" cy="9" r="7" />
    <path d="M15 15L20 20" />
  </svg>
);

export default function Navbar() {
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [profileHovered, setProfileHovered] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector((state) => state.auth.token);
  const isLoggedIn = Boolean(token);
  const womenCategories = useSelector(state => state.categories.women || []);
  const menCategories = useSelector(state => state.categories.men || []);
  const kidsCategories = useSelector(state => state.categories.kids || []);
  const cartItems = useSelector(state => state.cart.cartItems || []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    dispatch(fetchWomenCategories());
    dispatch(fetchMenCategories());
    dispatch(fetchKidsCategories());
  }, [dispatch]);

  const navCategories = [
    { key: "all", label: "ALL", link: "/products" },
    { key: "men", label: "MEN", link: "/products/men", categories: menCategories },
    { key: "women", label: "WOMEN", link: "/products/women", categories: womenCategories },
    { key: "kids", label: "KIDS", link: "/products/kids", categories: kidsCategories },
    { key: "genz", label: "GENZ", link: "/products/genz" },
    { key: "studio", label: "STUDIO", isNew: true, link: "/products/studio" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/products?search=${searchValue}`);
    }
  };

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white shadow-lg' 
        : 'bg-white shadow-md'
    }`}>
      <div className="max-w-[1600px] mx-auto px-8 py-4">
        <div className="flex items-center justify-between gap-8">
          
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 group">
            <div className="flex items-center gap-3">
              {/* Shopping Bag Icon Logo */}
              <div className="relative">
                <div className="w-11 h-11 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                    <line x1="3" y1="6" x2="21" y2="6"/>
                    <path d="M16 10a4 4 0 0 1-8 0"/>
                  </svg>
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              
              {/* Brand Text */}
              <div className="hidden sm:block">
                <h1 className="text-lg font-extrabold text-gray-900 tracking-tight leading-tight">
                  UrbanWear Co.
                </h1>
                <p className="text-[9px] text-blue-600 -mt-0.5 tracking-widest font-semibold">
                  PREMIUM FASHION
                </p>
              </div>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            <Link 
              to="/home"
              className="font-bold text-sm tracking-wide text-gray-700 hover:text-blue-600 transition-colors duration-200 relative group"
            >
              HOME
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
            </Link>

            {navCategories.map((cat) => (
              <div
                key={cat.key}
                onMouseEnter={() => setHoveredCategory(cat.key)}
                onMouseLeave={() => setHoveredCategory(null)}
                className="relative"
              >
                <Link
                  to={cat.link}
                  className={`font-bold text-sm tracking-wide transition-colors duration-200 flex items-center gap-2 relative group ${
                    hoveredCategory === cat.key ? 'text-blue-600' : 'text-gray-700'
                  }`}
                >
                  {cat.label}
                  {cat.isNew && (
                    <span className="bg-blue-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                      NEW
                    </span>
                  )}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-blue-600 transition-all duration-300 ${
                    hoveredCategory === cat.key ? 'w-full' : 'w-0'
                  }`}></span>
                </Link>

                {/* Dropdown */}
                {cat.categories && hoveredCategory === cat.key && cat.categories.length > 0 && (
                  <div className="absolute left-0 top-full mt-4 z-50 bg-white rounded-xl shadow-2xl border border-gray-100 p-4 min-w-[300px]">
                    <div className="mb-3 pb-2 border-b border-gray-100">
                      <h4 className="text-sm font-bold text-gray-800">
                        Shop {cat.label}
                      </h4>
                    </div>
                    <ul className="space-y-1 max-h-[350px] overflow-y-auto">
                      {cat.categories.map(sub => (
                        <li key={sub.id}>
                          <button
                            onClick={() => {
                              navigate(`/products/${cat.key}/${sub.name.toLowerCase()}`);
                              setHoveredCategory(null);
                            }}
                            className="w-full text-left text-gray-600 hover:text-blue-600 hover:bg-gray-50 py-2 px-3 rounded-lg transition-colors duration-200 font-medium text-sm"
                          >
                            {sub.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-[500px]">
            <div 
              className={`relative flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 ${
                searchFocused 
                  ? 'bg-gray-50 ring-2 ring-blue-500' 
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              <SearchIcon />
              <input
                type="text"
                placeholder="Search for products, brands and more"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className="bg-transparent outline-none text-gray-800 w-full text-sm placeholder:text-gray-500"
              />
              {searchValue && (
                <button
                  type="button"
                  onClick={() => setSearchValue("")}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                  </svg>
                </button>
              )}
            </div>
          </form>

          {/* Right Icons */}
          <div className="flex items-center gap-6">
            <div className="relative">
              <button
                onClick={() => setProfileHovered(!profileHovered)}
                className="group flex flex-col items-center text-gray-700 hover:text-blue-600 transition-colors duration-200"
              >
                <ProfileIcon />
                <span className="text-xs mt-1 font-semibold">Profile</span>
              </button>
              <ProfileDropdown 
                show={profileHovered} 
                onHide={() => setProfileHovered(false)} 
                isLoggedIn={isLoggedIn} 
              />
            </div>

            <Link to="/wishlist" className="group flex flex-col items-center text-gray-700 hover:text-blue-600 transition-colors duration-200">
              <HeartIcon />
              <span className="text-xs mt-1 font-semibold">Wishlist</span>
            </Link>

            <Link to="/cart" className="group flex flex-col items-center text-gray-700 hover:text-blue-600 transition-colors duration-200">
              <BagIcon count={cartItems.length} />
              <span className="text-xs mt-1 font-semibold">Bag</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
