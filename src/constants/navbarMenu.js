// src/constants/navbarMenu.js
export const NAV_MENU = [
  {
    label: "HOME",
    key: "home",
    isNew: false,
    megaMenu: [],
    link: "/home"
  },
  {
    label: "All",
    key: "all",
    isNew: false,
    megaMenu: [],
    link: "/products"
  },
  {
    label: "MEN",
    key: "men",
    isNew: false,
    megaMenu: [
      {
        title: "Topwear",
        items: ["Ethnic", "Western Wear", "Formal Wear"],
      },
      {
        title: "Bottomwear",
        items: ["Jeans", "Casual Trousers", "Shorts"],
      },
      // Add more columns if needed
    ],
    link: "/men"
  },
  {
    label: "WOMEN",
    key: "women",
    isNew: false,
    megaMenu: [/*...*/],
    link: "/women"
  },
  {
    label: "KIDS",
    key: "kids",
    isNew: false,
    megaMenu: [],
    link: "/kids"
  },

  {
    label: "GENZ",
    key: "genz",
    isNew: false,
    megaMenu: [],
  },
  {
    label: "STUDIO",
    key: "studio",
    isNew: true,
    megaMenu: [],
  }
]