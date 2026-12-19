"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const menus = [
  {
    name: "Women’s",
    columns: [
      {
        title: "Women’s Fashion",
        links: ["Dresses", "Tees", "Blouses & Shirts", "Hoodies & Sweatshirts"],
      },
      { title: "Bottoms", links: ["Leggings", "Skirts", "Shorts", "Jeans"] },
      { title: "Swimwear", links: ["Bikini Sets", "Cover-Up"] },
    ],
  },
  {
    name: "Men’s",
    columns: [
      {
        title: "Men’s Fashion",
        links: ["Shirts", "T-Shirts", "Jackets", "Sweaters"],
      },
      { title: "Bottoms", links: ["Jeans", "Shorts", "Trousers"] },
      { title: "Accessories", links: ["Bags", "Watches", "Sunglasses"] },
    ],
  },
  {
    name: "Clothing",
    columns: [
      {
        title: "Shop Clothing",
        links: ["New Arrivals", "Best Sellers", "Sale", "Everyday Basics"],
      },
      { title: "Women", links: ["Dresses", "Tops", "Outerwear", "Activewear"] },
      {
        title: "Men",
        links: ["Shirts", "T-Shirts", "Outerwear", "Activewear"],
      },
    ],
  },
  {
    name: "Shoes",
    columns: [
      {
        title: "Shop Layout",
        links: [
          "Full Width - 3 Columns",
          "Full Width - 4 Columns",
          "Full Width - 5 Columns",
          "Sidebar - 3 Columns",
          "Sidebar - 4 Columns",
        ],
      },
      {
        title: "Product",
        links: [
          "Product Default",
          "Sale Product",
          "Out Of Stock",
          "Variant Product",
          "Accordion Product",
        ],
      },
      {
        title: "Product Featured",
        links: [
          "Magic Zoom",
          "Countdown",
          "Sticky Add To Cart",
          "Left Thumbnail",
          "Right Thumbnail",
        ],
      },
    ],
  },
  {
    name: "Accessories",
    columns: [
      {
        title: "Accessories",
        links: ["Sunglasses", "Jewelry", "Belts", "Scarves"],
      },
      {
        title: "Featured",
        links: ["New Arrivals", "Popular Picks", "Gifts", "Sale"],
      },
      { title: "Collections", links: ["Spring Collection", "Summer Edit"] },
    ],
  },
  {
    name: "Beauty",
    columns: [
      {
        title: "Beauty & Care",
        links: ["Makeup", "Skin Care", "Hair Care", "Fragrance"],
      },
      {
        title: "Popular",
        links: ["New Arrivals", "Best Sellers", "Travel Sizes"],
      },
      { title: "Featured", links: ["Gift Sets", "Daily Essentials"] },
    ],
  },
  {
    name: "Bags",
    columns: [
      {
        title: "Handbags",
        links: ["Shoulder Bags", "Crossbody Bags", "Tote Bags", "Clutches"],
      },
      { title: "Travel", links: ["Backpacks", "Weekenders", "Luggage"] },
      { title: "Featured", links: ["New Season", "Bestsellers"] },
    ],
  },
  {
    name: "Electronics",
    columns: [
      {
        title: "Electronics",
        links: ["Audio", "Mobile Accessories", "Smart Watches"],
      },
      { title: "Featured", links: ["New Arrivals", "Popular Picks"] },
      { title: "More", links: ["Home Tech", "Travel Tech"] },
    ],
  },
  {
    name: "Home & Kitchen",
    columns: [
      { title: "Home", links: ["Decor", "Bedding", "Storage"] },
      { title: "Kitchen", links: ["Cookware", "Tableware", "Accessories"] },
      { title: "Featured", links: ["New Arrivals", "Popular Picks"] },
    ],
  },
  {
    name: "More",
    columns: [
      { title: "Explore", links: ["Latest News", "Top Brands", "Gift Cards"] },
      { title: "Customer Care", links: ["Contact Us", "Shipping", "Returns"] },
      { title: "Discover", links: ["Trending", "Collections"] },
    ],
  },
];

const promoCards = [
  { title: "Summer Sale", image: "/summer-sale/summer.jpg" },
  { title: "Beach Style", image: "/hero-two/shoes.jpg" },
  { title: "Sleep & Lounge", image: "/new-products/sweatshirt.jpg" },
];

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-5 w-5 shrink-0"
    >
      <path
        d="M3 6h18M3 12h18M3 18h18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-3 w-3">
      <path
        d="m4 6 4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0"
    >
      <path
        d="m6 3 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CategoryMegaMenu() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const selected = menus[active];

  return (
    <div
      className="relative shrink-0"
      onMouseEnter={() => {
        if (!pinned) setOpen(true);
      }}
      onMouseLeave={() => {
        if (!pinned) setOpen(false);
      }}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (
          !pinned &&
          !event.currentTarget.contains(event.relatedTarget as Node | null)
        )
          setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setPinned(false);
          setOpen(false);
        }
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="category-mega-menu"
        onClick={() => {
          const next = !pinned;
          setPinned(next);
          setOpen(next);
        }}
        className="flex h-full items-center gap-2 bg-[#df4d06] px-3 py-3 text-[10px] font-semibold uppercase tracking-wide sm:px-5 sm:text-xs"
      >
        <MenuIcon />
        <span className="hidden sm:inline">Shop by categories</span>
        <span className="sm:hidden">Categories</span>
        <span
          aria-hidden="true"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <ChevronDownIcon />
        </span>
      </button>

      <div
        id="category-mega-menu"
        className={`absolute left-0 top-full z-[60] grid w-[min(1168px,calc(100vw-32px))] origin-top-left grid-cols-[minmax(132px,260px)_minmax(0,1fr)] overflow-hidden rounded-b-lg bg-white text-[#222] shadow-[0_16px_32px_rgba(0,0,0,0.18)] transition-all duration-200 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
      >
        <aside className="bg-[#ee5709] text-white">
          {menus.map((menu, index) => (
            <button
              key={menu.name}
              type="button"
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
              className={`flex w-full items-center justify-between border-b border-white/15 px-3 py-2.5 text-left text-[11px] transition-colors sm:px-5 sm:py-3 sm:text-xs ${active === index ? "bg-[#d94c05]" : "hover:bg-[#d94c05]"}`}
            >
              <span className="flex items-center gap-2.5">
                <span aria-hidden="true" className="w-4 text-center text-sm">
                  {index < 2 ? "♙" : index === 3 ? "⌁" : "☷"}
                </span>
                {menu.name}
              </span>
              <span aria-hidden="true" className="text-white/70">
                <ChevronRightIcon />
              </span>
            </button>
          ))}
        </aside>

        <div className="min-w-0 p-4 sm:p-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
            {selected.columns.map((column) => (
              <div key={column.title}>
                <h2 className="mb-3 text-[11px] font-semibold sm:text-sm">
                  {column.title}
                </h2>
                <ul className="space-y-2">
                  {column.links.map((link) => (
                    <li key={link}>
                      <Link
                        href={`/collections/${link.toLowerCase().replaceAll(" ", "-")}`}
                        className="text-[10px] text-[#555] transition-colors hover:text-[#e95721] sm:text-xs"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4">
            {promoCards.map((promo) => (
              <Link
                key={promo.title}
                href="/collections"
                className="card-hover relative flex h-[64px] items-center overflow-hidden rounded border border-[#e5e5e5] px-3 sm:h-[78px] sm:px-5"
              >
                <span className="relative z-10 text-[10px] font-semibold sm:text-xs">
                  {promo.title}
                </span>
                <Image
                  src={promo.image}
                  alt=""
                  fill
                  sizes="(max-width: 639px) 0px, 15vw"
                  className="object-cover object-right opacity-70 transition-transform duration-300 hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
