// // src/pages/Home.jsx
// import React from "react";

// // Demo banners and images from various sources
// const BANNER_MAIN = "https://assets.myntassets.com/w_980,h_400,q_90,fl_progressive,pg_1/assets/images/2023/9/22/2d9c8332-3718-4fae-8e99-051f43ce18c31695363760362-EBD-Desktop-Banner.jpg";
// const BANNER_OFFER = "https://assets.myntassets.com/pages/images/2023/8/1/63e5da79-cfdc-4868-a0ea-6ab56836ba441690886861097-Flat-300-off.png";
// const BANNER_CASHBACK = "https://rukminim2.flixcart.com/flap/3376/560/image/d6102e6be577ad22.jpg?q=50";
// const SPONSORS = [
//   {
//     name: "U.S. Polo Assn.",
//     src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI6qYvP_sMduJClrOs1170hwuUjH9LLn0iWA&s",
//     href: "#",
//   },
//   {
//     name: "PUMA",
//     src: "https://fabrikbrands.com/wp-content/uploads/Puma-Logo-1-1155x770.png",
//     href: "#",
//   },
//   {
//     name: "JACK & JONES",
//     src: "https://www.ecogents.com/cdn/shop/collections/4419ad3ce54546cc68326406e523890b.jpg?v=1650198404",
//     href: "#",
//   },
// ];

// const CATEGORY_LIST = [
//   {
//     name: "Ethnic Wear",
//     offer: "50-80% OFF",
//     img: "https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/21334304/2023/10/4/10d96212-4d28-447f-8ab7-cd15b91e503f1696406650695-anayna-Red-Floral-Ethnic-A-Line-Cotton-Midi-Ethnic-Dress-764-6.jpg",
//   },
//   {
//     name: "Casual Wear",
//     offer: "40-80% OFF",
//     img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5bUddq93hRLYolhYnCAvB9FPT10NyUaqvLg&s",
//   },
//   {
//     name: "Men's Activewear",
//     offer: "30-70% OFF",
//     img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuN_Ahv1gg50MpXwp1z5R7fx0UbaKeQxNaYg&s",
//   },
//   {
//     name: "Women's Activewear",
//     offer: "30-70% OFF",
//     img: "https://media.boohoo.com/i/boohoo/gzz36273_blue_xl?w=900&qlt=default&fmt.jp2.qlt=70&fmt=auto&sm=fit",
//   },
//   {
//     name: "Western Wear",
//     offer: "40-80% OFF",
//     img: "https://images.jdmagicbox.com/quickquotes/images_main/women-snowflake-western-dress-white-l-2224666203-bfdm0qgt.jpg",
//   },
//   {
//     name: "Formal wear",
//     offer: "30-80% OFF",
//     img: "https://cdn.shopify.com/s/files/1/0705/6071/0947/files/Suits_Tuxedos.png?v=1739215827",
//   },
// ];

// export default function Home() {
//   return (
//     <div className="w-full bg-white">
//       {/* Top Banner */}
//       <div className="max-w-7xl mx-auto px-2">
//         <img
//           src="https://img.freepik.com/premium-vector/flat-design-fashion-trends-facebook-cover-template_23-2149938103.jpg"
//           alt="Big Festival Banner"
//           className="rounded-lg w-full h-auto object-cover shadow-lg"
//         />
//       </div>

//       {/* For Him & For Her Call-to-action */}
//       <div className="w-full bg-blue-50 py-12">
//         <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-8 items-stretch">
//           {/* For Him */}
//           <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-lg overflow-hidden items-center p-8 min-h-[340px]">
//             <img
//               src="https://t4.ftcdn.net/jpg/02/66/27/27/360_F_266272736_JqAyqk4q5GEM6M6kiX2s1UT0h63iw4q5.jpg"
//               alt="For Him"
//               className="h-52 w-auto object-cover rounded-xl shadow mb-4"
//               style={{ maxWidth: 1022 }}
//             />
//             <button className="mt-auto bg-yellow-400 text-gray-900 px-8 py-2 text-lg rounded-full font-bold shadow hover:bg-pink-300 hover:text-pink-900 transition">
//               For Him
//             </button>
//           </div>
//           {/* For Her */}
//           <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-lg overflow-hidden items-center p-8 min-h-[340px]">
//             <img
//               src="https://www.themodelskit.co.uk/wp-content/uploads/2021/12/shutterstock_1855048690.jpg"
//               alt="For Her"
//               className="h-52 w-auto object-cover rounded-xl shadow mb-4"
//               style={{ maxWidth: 288 }}
//             />
//             <button className="mt-auto bg-pink-400 text-white px-8 py-2 text-lg rounded-full font-bold shadow hover:bg-yellow-400 hover:text-gray-900 transition">
//               For Her
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Flash Offer Banner & Sponsors */}
//       <div className="max-w-7xl mx-auto px-2 py-2">
//         <img
//           src="https://dynamic.brandcrowd.com/template/preview/design/d2cf0bc2-f65c-45ff-9506-6e422277a120?v=4&designTemplateVersion=1&size=design-preview-standalone-1x"
//           alt="Big Offer Banner"
//           className="w-full h-auto object-cover rounded-md shadow"
//         />
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-8">
//           {SPONSORS.map((sponsor) => (
//             <div key={sponsor.name} className="flex flex-col items-center justify-center">
//               <a href={sponsor.href} target="_blank" rel="noopener noreferrer">
//                 <img src={sponsor.src} alt={sponsor.name} className="h-12 w-auto object-contain mb-2" />
//               </a>
//               <div className="font-semibold text-gray-700 text-center">{sponsor.name}</div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Cashback & Infocus */}
//       <div className="max-w-7xl mx-auto px-2">
//         <img
//           src={BANNER_CASHBACK}
//           alt="Cashback Banner"
//           className="w-full h-auto object-cover rounded-md shadow mb-4"
//         />
//         <div className="w-full flex items-center justify-center mb-5">
//           <img
//             src="https://assets.myntassets.com/h_1440,q_90,w_1080/v1/assets/images/12018982/2020/9/29/4643a0f9-1166-445e-ae02-3bd5ffb8c89d1601371091266-Infocus-Today-Banner.jpg"
//             alt="Infocus Today"
//             className="w-80 md:w-[500px] rounded-lg"
//           />
//         </div>
//       </div>

//       {/* SHOP BY CATEGORY */}
//       <div className="max-w-7xl mx-auto pt-10 px-2 pb-4">
//         <h2 className="text-3xl md:text-4xl text-center font-bold text-yellow-700 mb-8 tracking-wider">
//           SHOP BY CATEGORY
//         </h2>
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
//           {CATEGORY_LIST.map(cat => (
//             <div
//               key={cat.name}
//               className="bg-white border border-yellow-300 rounded-lg shadow-sm flex flex-col items-center p-3 transition-all duration-200 hover:shadow-md hover:border-pink-300 hover:-translate-y-1 min-w-[140px] max-w-[150px] mx-auto"
//               style={{ minHeight: 240 }}
//             >
//               <div className="w-full h-[120px] flex items-center justify-center mb-3">
//                 <img
//                   src={cat.img}
//                   alt={cat.name}
//                   className="object-contain h-full w-full rounded-md bg-gray-50"
//                   style={{ maxHeight: 114, maxWidth: 110 }}
//                 />
//               </div>
//               <div className="font-semibold text-gray-800 mb-1 text-center">{cat.name}</div>
//               <div className="text-pink-600 font-bold text-xs mb-2 text-center">{cat.offer}</div>
//               <button className="mt-auto bg-pink-500 text-white px-4 py-1 rounded-full text-xs font-semibold shadow-sm hover:bg-yellow-400 hover:text-gray-900 transition">
//                 Shop Now
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const HERO_SLIDES = [
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&h=500&fit=crop",
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&h=500&fit=crop",
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=500&fit=crop",
];

const CATEGORY_LIST = [
  { 
    name: "Ethnic Wear", 
    offer: "50-80% OFF", 
    img: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=500&fit=crop", 
    link: "/products/women/ethnic" 
  },
  { 
    name: "Casual Wear", 
    offer: "40-80% OFF", 
    img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop", 
    link: "/products/women/casual" 
  },
  { 
    name: "Men's Activewear", 
    offer: "30-70% OFF", 
    img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=500&fit=crop", 
    link: "/products/men/activewear" 
  },
  { 
    name: "Women's Activewear", 
    offer: "30-70% OFF", 
    img: "https://images.unsplash.com/photo-1518459031867-a89b944bffe4?w=400&h=500&fit=crop", 
    link: "/products/women/activewear" 
  },
  { 
    name: "Western Wear", 
    offer: "40-80% OFF", 
    img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop", 
    link: "/products/women/western" 
  },
  { 
    name: "Formal Wear", 
    offer: "30-80% OFF", 
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=500&fit=crop", 
    link: "/products/men/formal" 
  },
];

const BRANDS = [
  { name: "Nike", src: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" },
  { name: "Adidas", src: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg" },
  { name: "Zara", src: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Zara_Logo.svg" },
];

const TRENDING_PRODUCTS = [
  {
    id: 1,
    name: "Floral Summer Dress",
    price: 49.99,
    originalPrice: 89.99,
    img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop",
    discount: 44,
  },
  {
    id: 2,
    name: "Men's Casual Shirt",
    price: 39.99,
    originalPrice: 59.99,
    img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop",
    discount: 33,
  },
  {
    id: 3,
    name: "Sports Running Shoes",
    price: 79.99,
    originalPrice: 129.99,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop",
    discount: 38,
  },
  {
    id: 4,
    name: "Designer Handbag",
    price: 99.99,
    originalPrice: 159.99,
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=500&fit=crop",
    discount: 37,
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-white">
      
      {/* HERO CAROUSEL */}
      <section className="relative w-full h-[500px] overflow-hidden bg-gray-900">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img src={slide} alt={`Slide ${idx + 1}`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          </div>
        ))}
        
        {/* Hero Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-2xl">
            Fashion That Speaks
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 drop-shadow-lg">
            Discover the latest trends • Up to 80% OFF
          </p>
          <Link
            to="/products"
            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-lg text-lg font-bold shadow-xl transition-all duration-300"
          >
            Shop Now
          </Link>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-10">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentSlide ? "bg-white w-8" : "bg-white/50 w-2"
              }`}
            />
          ))}
        </div>
      </section>

      {/* TOP BANNER */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="relative overflow-hidden rounded-xl shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=1400&h=300&fit=crop"
            alt="Top Banner"
            className="w-full h-[200px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-purple-900/70 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-white mb-2">New Season Arrivals</h2>
              <p className="text-white text-lg">Shop the latest collection now</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOR HIM & FOR HER */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {/* For Him */}
          <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500">
            <img
              src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=800&h=500&fit=crop"
              alt="For Him"
              className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8">
              <h3 className="text-4xl font-bold text-white mb-4">For Him</h3>
              <Link
                to="/products/men"
                className="inline-block bg-white text-gray-900 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all duration-300 shadow-xl"
              >
                Shop Men's Collection
              </Link>
            </div>
          </div>

          {/* For Her */}
          <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500">
            <img
              src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&h=500&fit=crop"
              alt="For Her"
              className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8">
              <h3 className="text-4xl font-bold text-white mb-4">For Her</h3>
              <Link
                to="/products/women"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold transition-all duration-300 shadow-xl"
              >
                Shop Women's Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FLASH OFFER BANNER */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="relative overflow-hidden rounded-xl shadow-lg bg-gradient-to-r from-red-600 to-orange-600 p-12 text-center">
          <div className="relative z-10">
            <h2 className="text-5xl font-bold text-white mb-4">Flash Sale!</h2>
            <p className="text-2xl text-white mb-4">Get Flat 50% OFF on Selected Items</p>
            <p className="text-white text-lg mb-6">Limited Time Offer • Ends Soon</p>
            <Link
              to="/products"
              className="inline-block bg-white text-red-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all duration-300 shadow-xl"
            >
              Shop Flash Sale
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED BRANDS */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Featured Brands
          </h2>
          <div className="grid grid-cols-3 gap-8">
            {BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="bg-white rounded-xl p-8 flex flex-col items-center justify-center hover:shadow-lg transition-all duration-300 border border-gray-200"
              >
                <img src={brand.src} alt={brand.name} className="h-16 w-auto object-contain mb-3" />
                <p className="font-semibold text-gray-700 text-sm">{brand.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASHBACK BANNER */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="relative overflow-hidden rounded-xl shadow-lg bg-gradient-to-r from-green-600 to-teal-600 p-12 text-center">
          <div className="relative z-10">
            <h2 className="text-5xl font-bold text-white mb-4">Cashback Offers</h2>
            <p className="text-2xl text-white mb-4">Get Up to 20% Cashback</p>
            <p className="text-white text-lg">On orders above $100</p>
          </div>
        </div>
      </section>

      {/* TRENDING PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Trending This Week
          </h2>
          <p className="text-gray-600 text-lg">Most popular picks right now</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {TRENDING_PRODUCTS.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-[300px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {product.discount && (
                  <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                    -{product.discount}%
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-900 mb-2 text-sm line-clamp-2">{product.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-gray-900">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* INFOCUS BANNER */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-center">
          <div className="relative overflow-hidden rounded-xl shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=800&fit=crop"
              alt="Infocus Today"
              className="w-full max-w-[600px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center p-8">
              <div className="text-center">
                <h3 className="text-3xl font-bold text-white mb-2">In Focus Today</h3>
                <p className="text-white text-lg">Curated picks just for you</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Shop By Category
          </h2>
          <p className="text-gray-600 text-lg">Explore our curated collections</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {CATEGORY_LIST.map((cat) => (
            <Link
              key={cat.name}
              to={cat.link}
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-900 text-center mb-1 text-sm">{cat.name}</h3>
                <p className="text-blue-600 font-bold text-xs text-center mb-3">{cat.offer}</p>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-bold shadow-md transition-all duration-300">
                  Shop Now
                </button>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SPECIAL OFFER BANNER */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="relative overflow-hidden rounded-2xl shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=1400&h=400&fit=crop"
            alt="Special Offer"
            className="w-full h-[400px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-blue-900/80 flex items-center justify-center">
            <div className="text-center px-4">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
                Big Festival Sale!
              </h2>
              <p className="text-xl text-white mb-6">Limited time offer • Don't miss out</p>
              <Link
                to="/products"
                className="inline-block bg-white text-gray-900 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-2xl"
              >
                Grab Deals Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-gradient-to-r from-slate-800 to-gray-900 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Stay Updated with Latest Trends
          </h2>
          <p className="text-white/90 mb-8 text-lg">
            Subscribe to our newsletter and get exclusive deals!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg text-gray-900 outline-none shadow-lg focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold transition-all duration-300 shadow-lg">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
