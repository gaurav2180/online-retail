// src/pages/Home.jsx
import React from "react";

// Demo banners and images from various sources
const BANNER_MAIN = "https://assets.myntassets.com/w_980,h_400,q_90,fl_progressive,pg_1/assets/images/2023/9/22/2d9c8332-3718-4fae-8e99-051f43ce18c31695363760362-EBD-Desktop-Banner.jpg";
const BANNER_OFFER = "https://assets.myntassets.com/pages/images/2023/8/1/63e5da79-cfdc-4868-a0ea-6ab56836ba441690886861097-Flat-300-off.png";
const BANNER_CASHBACK = "https://rukminim2.flixcart.com/flap/3376/560/image/d6102e6be577ad22.jpg?q=50";
const SPONSORS = [
  {
    name: "U.S. Polo Assn.",
    src: "https://upload.wikimedia.org/wikipedia/commons/b/b9/U_S_Polo_Assn_logo.png",
    href: "#",
  },
  {
    name: "PUMA",
    src: "https://www.puma.com/static/puma_theme/images/logo-puma-black.png",
    href: "#",
  },
  {
    name: "JACK & JONES",
    src: "https://upload.wikimedia.org/wikipedia/commons/1/19/Logo_Jack_%26_Jones.png",
    href: "#",
  },
];

const CATEGORY_LIST = [
  {
    name: "Ethnic Wear",
    offer: "50-80% OFF",
    img: "https://tse4.mm.bing.net/th/id/OIP.N0pfMh0072Ndg_MTbiN18QHaJ4?w=184&h=245&c=7&r=0&o=7&pid=1.7&rm=3",
  },
  {
    name: "Casual Wear",
    offer: "40-80% OFF",
    img: "https://tse4.mm.bing.net/th/id/OIP.r6YPp5OnSL1BbbSL3ByeDwHaJl?w=184&h=300&c=7&r=0&o=7&pid=1.7&rm=3",
  },
  {
    name: "Men's Activewear",
    offer: "30-70% OFF",
    img: "https://assets.myntassets.com/assets/images/16645516/2022/1/4/cc934e83-https://tse1.mm.bing.net/th/id/OIP.59znFcBFr8iQPT-4DXyuqgHaO2?w=174&h=350&c=7&r=0&o=7&pid=1.7&rm=3-405c-ba07-6accc5e8a18b1641282074234-Roadster-Men-Grey-Printed-V-Neck-T-shirt-2141641282073992-4.jpg",
  },
  {
    name: "Women's Activewear",
    offer: "30-70% OFF",
    img: "https://assets.myntassets.com/assets/images/25096384/2023/9/18/86aeb2df-00fd-4e81-b7d9-c6f0faee56bc1695036698637WomensActivewear1.jpg",
  },
  {
    name: "Western Wear",
    offer: "40-80% OFF",
    img: "https://assets.myntassets.com/v1/assets/images/22891670/2023/7/10/f96da946-20e1-498c-b078-ef0a9dbdff461688984878272-KETCH-Women-pink-Solid-A-Line-Dress-9061688984877738-1.jpg",
  },
  {
    name: "Sportswear",
    offer: "30-80% OFF",
    img: "https://assets.myntassets.com/v1/assets/images/23485184/2023/7/10/648ba1f9-ba73-4582-bffa-0886e071f7031688981849582-ADIDAS-Men-Black-Brand-Logo-Printed-Round-Neck-Sports-T-shirt-2.jpg",
  },
];

export default function Home() {
  return (
    <div className="w-full bg-white">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-2">
        <img
          src={BANNER_MAIN}
          alt="Big Festival Banner"
          className="rounded-lg w-full h-auto object-cover shadow-lg"
        />
      </div>

      {/* For Him & For Her Call-to-action */}
      <div className="max-w-7xl mx-auto px-2 flex flex-col md:flex-row justify-between items-center py-6 gap-8">
        <div className="flex-1 flex flex-col items-center">
          <img
            src="https://assets.myntassets.com/w_480,h_640,q_90,fl_progressive,pg_1/assets/images/11644568/2020/6/2/3b6819fe-1d7a-4b46-8f01-09f573a4c12d1591100720896-HERENOW-Men-Shirts-7471591100719178-3.jpg"
            alt="For Him"
            className="h-44 w-auto rounded-xl border-4 border-yellow-400 shadow-lg mb-2"
          />
          <button className="bg-yellow-400 text-gray-900 px-5 py-1 rounded-full font-semibold shadow hover:bg-pink-300 transition">
            For Him
          </button>
        </div>
        <div className="flex-1 flex flex-col items-center">
          <img
            src="https://assets.myntassets.com/w_480,h_640,q_90,fl_progressive,pg_1/assets/images/14346708/2022/2/10/493ab7e5-725b-4dc7-8238-7773e00c59b31644475722879-Sangria-Women-Pink-Floral-Ethnic-Printed-Kurti-3931644475722418-2.jpg"
            alt="For Her"
            className="h-44 w-auto rounded-xl border-4 border-pink-300 shadow-lg mb-2"
          />
          <button className="bg-pink-400 text-white px-5 py-1 rounded-full font-semibold shadow hover:bg-yellow-400 transition">
            For Her
          </button>
        </div>
      </div>

      {/* Flash Offer Banner & Sponsors */}
      <div className="max-w-7xl mx-auto px-2 py-2">
        <img
          src={BANNER_OFFER}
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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 justify-items-center">
          {CATEGORY_LIST.map((cat) => (
            <div key={cat.name} className="bg-yellow-100 rounded-xl shadow-lg px-3 py-5 flex flex-col items-center hover:bg-pink-100 transition duration-200">
              <img
                src={cat.img}
                alt={cat.name}
                className="h-32 w-24 object-cover rounded-lg mb-3 border-2 border-yellow-300 shadow"
              />
              <div className="font-semibold text-gray-900 mb-1 text-center">{cat.name}</div>
              <div className="text-pink-600 font-bold mb-1 text-center">{cat.offer}</div>
              <button className="bg-pink-500 text-white px-3 py-[3px] rounded-full text-xs shadow hover:bg-yellow-400 hover:text-gray-900">
                Shop Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}