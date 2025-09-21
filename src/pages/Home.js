// src/pages/Home.jsx
import React from "react";

// Demo banners and images from various sources
const BANNER_MAIN = "https://assets.myntassets.com/w_980,h_400,q_90,fl_progressive,pg_1/assets/images/2023/9/22/2d9c8332-3718-4fae-8e99-051f43ce18c31695363760362-EBD-Desktop-Banner.jpg";
const BANNER_OFFER = "https://assets.myntassets.com/pages/images/2023/8/1/63e5da79-cfdc-4868-a0ea-6ab56836ba441690886861097-Flat-300-off.png";
const BANNER_CASHBACK = "https://rukminim2.flixcart.com/flap/3376/560/image/d6102e6be577ad22.jpg?q=50";
const SPONSORS = [
  {
    name: "U.S. Polo Assn.",
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI6qYvP_sMduJClrOs1170hwuUjH9LLn0iWA&s",
    href: "#",
  },
  {
    name: "PUMA",
    src: "https://fabrikbrands.com/wp-content/uploads/Puma-Logo-1-1155x770.png",
    href: "#",
  },
  {
    name: "JACK & JONES",
    src: "https://www.ecogents.com/cdn/shop/collections/4419ad3ce54546cc68326406e523890b.jpg?v=1650198404",
    href: "#",
  },
];

const CATEGORY_LIST = [
  {
    name: "Ethnic Wear",
    offer: "50-80% OFF",
    img: "https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/21334304/2023/10/4/10d96212-4d28-447f-8ab7-cd15b91e503f1696406650695-anayna-Red-Floral-Ethnic-A-Line-Cotton-Midi-Ethnic-Dress-764-6.jpg",
  },
  {
    name: "Casual Wear",
    offer: "40-80% OFF",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5bUddq93hRLYolhYnCAvB9FPT10NyUaqvLg&s",
  },
  {
    name: "Men's Activewear",
    offer: "30-70% OFF",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuN_Ahv1gg50MpXwp1z5R7fx0UbaKeQxNaYg&s",
  },
  {
    name: "Women's Activewear",
    offer: "30-70% OFF",
    img: "https://media.boohoo.com/i/boohoo/gzz36273_blue_xl?w=900&qlt=default&fmt.jp2.qlt=70&fmt=auto&sm=fit",
  },
  {
    name: "Western Wear",
    offer: "40-80% OFF",
    img: "https://images.jdmagicbox.com/quickquotes/images_main/women-snowflake-western-dress-white-l-2224666203-bfdm0qgt.jpg",
  },
  {
    name: "Formal wear",
    offer: "30-80% OFF",
    img: "https://cdn.shopify.com/s/files/1/0705/6071/0947/files/Suits_Tuxedos.png?v=1739215827",
  },
];

export default function Home() {
  return (
    <div className="w-full bg-white">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-2">
        <img
          src="https://img.freepik.com/premium-vector/flat-design-fashion-trends-facebook-cover-template_23-2149938103.jpg"
          alt="Big Festival Banner"
          className="rounded-lg w-full h-auto object-cover shadow-lg"
        />
      </div>

      {/* For Him & For Her Call-to-action */}
      <div className="w-full bg-blue-50 py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-8 items-stretch">
          {/* For Him */}
          <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-lg overflow-hidden items-center p-8 min-h-[340px]">
            <img
              src="https://t4.ftcdn.net/jpg/02/66/27/27/360_F_266272736_JqAyqk4q5GEM6M6kiX2s1UT0h63iw4q5.jpg"
              alt="For Him"
              className="h-52 w-auto object-cover rounded-xl shadow mb-4"
              style={{ maxWidth: 1022 }}
            />
            <button className="mt-auto bg-yellow-400 text-gray-900 px-8 py-2 text-lg rounded-full font-bold shadow hover:bg-pink-300 hover:text-pink-900 transition">
              For Him
            </button>
          </div>
          {/* For Her */}
          <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-lg overflow-hidden items-center p-8 min-h-[340px]">
            <img
              src="https://www.themodelskit.co.uk/wp-content/uploads/2021/12/shutterstock_1855048690.jpg"
              alt="For Her"
              className="h-52 w-auto object-cover rounded-xl shadow mb-4"
              style={{ maxWidth: 288 }}
            />
            <button className="mt-auto bg-pink-400 text-white px-8 py-2 text-lg rounded-full font-bold shadow hover:bg-yellow-400 hover:text-gray-900 transition">
              For Her
            </button>
          </div>
        </div>
      </div>

      {/* Flash Offer Banner & Sponsors */}
      <div className="max-w-7xl mx-auto px-2 py-2">
        <img
          src="https://dynamic.brandcrowd.com/template/preview/design/d2cf0bc2-f65c-45ff-9506-6e422277a120?v=4&designTemplateVersion=1&size=design-preview-standalone-1x"
          alt="Big Offer Banner"
          className="w-full h-auto object-cover rounded-md shadow"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-8">
          {SPONSORS.map((sponsor) => (
            <div key={sponsor.name} className="flex flex-col items-center justify-center">
              <a href={sponsor.href} target="_blank" rel="noopener noreferrer">
                <img src={sponsor.src} alt={sponsor.name} className="h-12 w-auto object-contain mb-2" />
              </a>
              <div className="font-semibold text-gray-700 text-center">{sponsor.name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Cashback & Infocus */}
      <div className="max-w-7xl mx-auto px-2">
        <img
          src={BANNER_CASHBACK}
          alt="Cashback Banner"
          className="w-full h-auto object-cover rounded-md shadow mb-4"
        />
        <div className="w-full flex items-center justify-center mb-5">
          <img
            src="https://assets.myntassets.com/h_1440,q_90,w_1080/v1/assets/images/12018982/2020/9/29/4643a0f9-1166-445e-ae02-3bd5ffb8c89d1601371091266-Infocus-Today-Banner.jpg"
            alt="Infocus Today"
            className="w-80 md:w-[500px] rounded-lg"
          />
        </div>
      </div>

      {/* SHOP BY CATEGORY */}
      <div className="max-w-7xl mx-auto pt-10 px-2 pb-4">
        <h2 className="text-3xl md:text-4xl text-center font-bold text-yellow-700 mb-8 tracking-wider">
          SHOP BY CATEGORY
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {CATEGORY_LIST.map(cat => (
            <div
              key={cat.name}
              className="bg-white border border-yellow-300 rounded-lg shadow-sm flex flex-col items-center p-3 transition-all duration-200 hover:shadow-md hover:border-pink-300 hover:-translate-y-1 min-w-[140px] max-w-[150px] mx-auto"
              style={{ minHeight: 240 }}
            >
              <div className="w-full h-[120px] flex items-center justify-center mb-3">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="object-contain h-full w-full rounded-md bg-gray-50"
                  style={{ maxHeight: 114, maxWidth: 110 }}
                />
              </div>
              <div className="font-semibold text-gray-800 mb-1 text-center">{cat.name}</div>
              <div className="text-pink-600 font-bold text-xs mb-2 text-center">{cat.offer}</div>
              <button className="mt-auto bg-pink-500 text-white px-4 py-1 rounded-full text-xs font-semibold shadow-sm hover:bg-yellow-400 hover:text-gray-900 transition">
                Shop Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}