import { NAV_MENU } from "../constants/navbarMenu";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ProfileDropdown from './ProfileDropdown';
import { useSelector, useDispatch } from "react-redux";
import { fetchWomenCategories, fetchMenCategories, fetchKidsCategories } from "../features/categories/categorySlice";
// Dummy SVG icons (Add your own or use react-icons)
const ProfileIcon = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <circle cx="11" cy="7" r="4" />
    <path d="M4 18c0-3 4-4 7-4s7 1 7 4" />
  </svg>
);
const HeartIcon = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <path d="M11 19s-7-4.5-7-9A5 5 0 0 1 11 5a5 5 0 0 1 7 5c0 4.5-7 9-7 9z" />
  </svg>
);
const BagIcon = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <rect x="5" y="8" width="12" height="9" rx="2" />
    <path d="M9 8V6a2 2 0 1 1 4 0v2" />
  </svg>
);

// Dummy logo
const Logo = () => (
  <img src="https://www.clipartmax.com/png/middle/126-1260911_logo-logo.png" alt="Logo" className="h-12 w-30" />
);


// Icon Components as before...

export default function Navbar() {
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [profileHovered, setProfileHovered] = useState(false);

  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);
  const isLoggedIn = Boolean(token);
  const womenCategories = useSelector(state => state.categories.women);
  const menCategories = useSelector(state => state.categories.men);
  const kidsCategories = useSelector(state => state.categories.kids);

  // Initial fetch
  useEffect(() => {
    dispatch(fetchWomenCategories());
    dispatch(fetchMenCategories());
    dispatch(fetchKidsCategories());
  }, [dispatch]);

  // Helper for menu
  const navCategories = [
    { key: "all", label: "ALL", link: "/products" },
    { key: "men", label: "MEN", link: "/products/men", categories: menCategories },
    { key: "women", label: "WOMEN", link: "/products/women", categories: womenCategories },
    { key: "kids", label: "KIDS", link: "/products/kids", categories: kidsCategories },
    { key: "genz", label: "GENZ", link: "#" },
    { key: "studio", label: "STUDIO", isNew: true, link: "#" },
  ];

  return (
    <nav className="bg-white shadow-navbar border-b border-gray-200 sticky top-0 z-50">
      <div className="w-full flex items-center py-4 px-8">
        <Link to="/" className="mr-2">
          <img src="https://cdn4.iconfinder.com/data/icons/logos-and-brands/512/354_Myntra_logo-512.png" alt="Logo" className="h-10 w-auto" />
        </Link>
        <div className="flex items-center gap-8 relative">
          <Link to="/home"
            className="font-semibold text-base tracking-wide text-gray-800 hover:text-pink-600 px-1 py-2 border-b-2 border-transparent">
            HOME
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
                className={`font-semibold text-base tracking-wide text-gray-800 hover:text-pink-600 px-1 py-2 border-b-2 transition-all outline-none ${hoveredCategory === cat.key ? "border-pink-600" : "border-transparent"}`}
              >
                {cat.label}
                {cat.isNew && <sup className="text-pink-500 ml-1 text-xs font-bold">NEW</sup>}
              </Link>
              {cat.categories && hoveredCategory === cat.key && cat.categories.length > 0 && (
                <div className="absolute left-0 top-full mt-1 z-40 bg-white border border-gray-200 shadow-lg p-4 min-w-[260px]">
                  <ul>
                    {cat.categories.map(sub => (
                      <li key={sub.id} className="text-gray-700 hover:text-pink-600 py-1 px-2 rounded cursor-pointer"
                        onClick={() => window.location.href = `/products/${cat.key}/${sub.name.toLowerCase()}`}>
                        {sub.name}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="ml-12 flex-1 flex justify-center">
          <div className="w-[380px] bg-gray-50 border border-gray-200 flex items-center gap-2 px-3 py-2 rounded focus-within:ring-2 ring-pink-200 transition-all">
            <svg width="18" height="18" fill="none" stroke="gray" strokeWidth={2}><circle cx="8" cy="8" r="7" /><path d="M14 14L11 11" /></svg>
            <input
              type="text"
              placeholder="Search for products, brands and more"
              className="bg-transparent outline-none text-gray-700 w-full text-[14px]"
            />
          </div>
        </div>
        <div className="ml-12 flex items-center gap-7 relative">
          <div
            className="group flex flex-col items-center cursor-pointer hover:text-pink-600 transition relative"
            onMouseEnter={() => setProfileHovered(true)}
            onMouseLeave={() => setProfileHovered(false)}
            tabIndex={0}
          >
            <ProfileIcon />
            <span className="text-[13px] mt-1 font-medium group-hover:text-pink-600">Profile</span>
            <ProfileDropdown show={profileHovered} onHide={() => setProfileHovered(false)} isLoggedIn={isLoggedIn} />
          </div>
          <Link to="/wishlist" className="group flex flex-col items-center hover:text-pink-600 transition">
            <HeartIcon />
            <span className="text-[13px] mt-1 font-medium group-hover:text-pink-600">Wishlist</span>
          </Link>
          <Link to="/cart" className="group flex flex-col items-center hover:text-pink-600 transition">
            <BagIcon />
            <span className="text-[13px] mt-1 font-medium group-hover:text-pink-600">Bag</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}