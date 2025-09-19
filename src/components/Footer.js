
import React from "react";

const socialIcons = [
  { href: "#", icon: <svg fill="currentColor" height="22" width="22" className="inline" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.592 0 0 .593 0 1.326v21.348C0 23.407.592 24 1.325 24h11.495v-9.294H9.691V11.01h3.129V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.1 2.795.143v3.24h-1.92c-1.492 0-1.781.708-1.781 1.749v2.292h3.562l-.465 3.697h-3.097V24h6.076C23.406 24 24 23.407 24 22.674V1.326C24 .593 23.406 0 22.675 0" /></svg> },
  { href: "#", icon: <svg fill="currentColor" height="22" width="22" className="inline" viewBox="0 0 24 24"><path d="M24 4.557a9.931 9.931 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724 9.864 9.864 0 0 1-3.127 1.195A4.916 4.916 0 0 0 16.616 3c-2.7 0-4.88 2.183-4.88 4.877 0 .38.045.753.126 1.113C7.728 8.839 4.1 6.917 1.671 4.15c-.419.714-.658 1.548-.658 2.445 0 1.687.862 3.17 2.17 4.04a4.898 4.898 0 0 1-2.212-.611v.061c0 2.363 1.683 4.333 3.918 4.777-.411.112-.845.172-1.292.172-.314 0-.615-.03-.916-.086.638 1.952 2.391 3.376 4.493 3.415A9.868 9.868 0 0 1 0 19.54a13.952 13.952 0 0 0 7.548 2.212c9.058 0 14.009-7.496 14.009-13.985 0-.21-.006-.423-.016-.63A9.784 9.784 0 0 0 24 4.557z" /></svg> },
  { href: "#", icon: <svg fill="currentColor" height="22" width="22" className="inline" viewBox="0 0 24 24"><path d="M21.805 6.181a2.888 2.888 0 0 0-2.034-2.041C18.042 3.826 12 3.826 12 3.826s-6.04 0-7.77.314A2.888 2.888 0 0 0 2.195 6.18C1.882 7.9 1.882 12 1.882 12s0 4.098.314 5.818a2.876 2.876 0 0 0 2.035 2.041c1.729.314 7.769.314 7.769.314s6.042 0 7.77-.314a2.862 2.862 0 0 0 2.034-2.04c.314-1.721.314-5.818.314-5.818s0-4.1-.315-5.819zM9.546 15.568V8.431l6.545 3.569-6.545 3.568z"/></svg> },
  { href: "#", icon: <svg fill="currentColor" height="22" width="22" className="inline" viewBox="0 0 24 24"><path d="M19.615 3.184c-1.045-.262-3.549-.367-7.615-.367s-6.569.105-7.615.367C2.611 3.444 2.073 4.066 2.073 4.997V19.01c0 .931.538 1.553 1.312 1.814 1.045.262 3.549.368 7.615.368s6.569-.106 7.615-.368c.774-.262 1.312-.883 1.312-1.814V4.997c0-.931-.538-1.553-1.312-1.813zM6.994 17.596v-8.25l7.919 4.125-7.919 4.125z"/></svg> },
  { href: "#", icon: <svg fill="currentColor" height="22" width="22" className="inline" viewBox="0 0 24 24"><path d="M12 2.163c-5.463.002-9.87 4.409-9.871 9.872 0 5.461 4.406 9.869 9.869 9.869s9.869-4.407 9.869-9.869c.001-5.463-4.406-9.87-9.869-9.872zm0 18.009a8.142 8.142 0 1 1 0-16.284 8.142 8.142 0 0 1 0 16.284zm0-11.847c-2.04 0-3.702 1.66-3.702 3.701 0 2.042 1.662 3.702 3.702 3.702s3.702-1.66 3.702-3.702c0-2.041-1.662-3.701-3.702-3.701zm0 5.668a1.967 1.967 0 1 1 0-3.933 1.967 1.967 0 0 1 0 3.933z"/></svg> },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 text-gray-700 text-sm">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Top grid (desktop: 5 columns, mobile: stacked) */}
        <div className="flex flex-col md:flex-row md:justify-between md:space-x-8 space-y-8 md:space-y-0">
          {/* 1. ONLINE SHOPPING + USEFUL LINKS */}
          <div className="md:w-2/5 flex flex-row flex-wrap gap-12">
            <div>
              <h3 className="font-semibold text-[15px] mb-2">ONLINE SHOPPING</h3>
              <ul className="space-y-1">
                <li><a href="#" className="hover:text-pink-600">Men</a></li>
                <li><a href="#" className="hover:text-pink-600">Women</a></li>
                <li><a href="#" className="hover:text-pink-600">Kids</a></li>
                <li><a href="#" className="hover:text-pink-600">Home</a></li>
                <li><a href="#" className="hover:text-pink-600">Beauty</a></li>
                <li><a href="#" className="hover:text-pink-600">Genz</a></li>
                <li><a href="#" className="hover:text-pink-600">Gift Cards</a></li>
                <li><a href="#" className="hover:text-pink-600">Myntra Insider</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-[15px] mb-2 mt-5 md:mt-0">USEFUL LINKS</h3>
              <ul className="space-y-1">
                <li><a href="#" className="hover:text-pink-600">Blog</a></li>
                <li><a href="#" className="hover:text-pink-600">Careers</a></li>
                <li><a href="#" className="hover:text-pink-600">Site Map</a></li>
                <li><a href="#" className="hover:text-pink-600">Corporate Information</a></li>
                <li><a href="#" className="hover:text-pink-600">Whitehat</a></li>
                <li><a href="#" className="hover:text-pink-600">Cleartrip</a></li>
                <li><a href="#" className="hover:text-pink-600">Myntra Global</a></li>
              </ul>
            </div>
          </div>
          {/* 2. CUSTOMER POLICIES */}
          <div className="md:w-1/5">
            <h3 className="font-semibold text-[15px] mb-2">CUSTOMER POLICIES</h3>
            <ul className="space-y-1">
              <li><a href="#" className="hover:text-pink-600">Contact Us</a></li>
              <li><a href="#" className="hover:text-pink-600">FAQ</a></li>
              <li><a href="#" className="hover:text-pink-600">T&C</a></li>
              <li><a href="#" className="hover:text-pink-600">Terms Of Use</a></li>
              <li><a href="#" className="hover:text-pink-600">Track Orders</a></li>
              <li><a href="#" className="hover:text-pink-600">Shipping</a></li>
              <li><a href="#" className="hover:text-pink-600">Cancellation</a></li>
              <li><a href="#" className="hover:text-pink-600">Returns</a></li>
              <li><a href="#" className="hover:text-pink-600">Privacy policy</a></li>
              <li><a href="#" className="hover:text-pink-600">Grievance Redressal</a></li>
            </ul>
          </div>
          {/* 3. MOBILE + SOCIAL */}
          <div className="md:w-1/5">
            <h3 className="font-semibold text-[15px] mb-2">EXPERIENCE MYNTRA APP ON MOBILE</h3>
            <div className="flex gap-3 mb-4">
              <a href="#"><img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-8" /></a>
              <a href="#"><img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" className="h-8" /></a>
            </div>
            <h3 className="font-semibold text-[15px] mb-2">KEEP IN TOUCH</h3>
            <div className="flex gap-3 mt-2">
              {socialIcons.map((soc, i) => (
                <a key={i} href={soc.href} className="text-gray-500 hover:text-pink-600 transition">{soc.icon}</a>
              ))}
            </div>
          </div>
          {/* 4. GUARANTEES AND RETURN INFO */}
          <div className="md:w-1/5 flex flex-col gap-6 md:gap-10 items-start justify-start mt-3 md:mt-0">
            <div className="flex items-center gap-3">
              <span>
                <svg width="34" height="34" fill="none" viewBox="0 0 34 34">
                  <circle cx="17" cy="17" r="16" stroke="#e5e7eb" strokeWidth="2"/>
                  <text x="50%" y="55%" textAnchor="middle" fill="#7b7b7b" fontSize="12px" fontWeight="bold" dy=".3em">ORIGINAL</text>
                </svg>
              </span>
              <span className="font-semibold text-gray-900 text-[15px]">100% ORIGINAL <span className="font-normal">guarantee for<br/>all products at myntra.com</span></span>
            </div>
            <div className="flex items-center gap-3">
              <span>
                <svg width="34" height="34" fill="none" viewBox="0 0 34 34">
                  <circle cx="17" cy="17" r="16" stroke="#e5e7eb" strokeWidth="2"/>
                  <text x="50%" y="52%" textAnchor="middle" fill="#7b7b7b" fontSize="14px" fontWeight="bold" dy=".3em">14</text>
                </svg>
              </span>
              <span className="font-semibold text-gray-900 text-[15px]">Return within 14days <span className="font-normal">of<br/>receiving your order</span></span>
            </div>
          </div>
        </div>
        {/* Divider */}
        <div className="border-t border-gray-200 my-6"></div>
        {/* Bottom */}
        <div className="text-[13px] text-gray-500 font-semibold mb-2">POPULAR SEARCHES</div>
        {/* ... (add real/popular search tags as needed) */}
      </div>
    </footer>
  );
}