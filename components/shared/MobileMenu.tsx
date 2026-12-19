"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const menuLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Page", href: "/page" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "About Us", href: "/about-us" },
];

const categories = [
  { name: "Women’s", links: ["Dresses", "Tops", "Jeans", "Shoes"] },
  { name: "Men’s", links: ["Shirts", "T-Shirts", "Jackets", "Shoes"] },
  { name: "Clothing", links: ["New Arrivals", "Best Sellers", "Sale"] },
  { name: "Shoes", links: ["Women’s Shoes", "Men’s Shoes", "Sneakers"] },
  { name: "Accessories", links: ["Bags", "Jewelry", "Sunglasses"] },
  { name: "Beauty & Health", links: ["Makeup", "Skin Care", "Hair Care"] },
  { name: "Bags", links: ["Handbags", "Backpacks", "Travel Bags"] },
  {
    name: "Electronics",
    links: ["Audio", "Mobile Accessories", "Smart Watches"],
  },
  { name: "Home & Kitchen", links: ["Decor", "Bedding", "Cookware"] },
];

function MenuIcon({ close = false }: { close?: boolean }) {
  return close ? (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
      <path
        d="m6 6 12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
      <path
        d="M3 6h18M3 12h18M3 18h18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Chevron({ open = false }: { open?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-45" : ""}`}
    >
      <path
        d="M8 3v10M3 8h10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronDown() {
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

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"menu" | "categories">("menu");
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((current) => !current)}
        className="grid h-8 w-8 shrink-0 place-items-center text-white transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden"
      >
        <MenuIcon />
      </button>

      {open && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full bg-black/40"
          />

          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="mobile-drawer-in absolute inset-y-0 left-0 flex w-[min(85vw,360px)] flex-col bg-white text-[#262626] shadow-2xl"
          >
            <div className="grid h-14 shrink-0 grid-cols-[1fr_1fr_44px] border-b border-gray-200 bg-[#f5f4f5] text-[11px] font-semibold uppercase tracking-wide">
              <button
                type="button"
                onClick={() => setTab("menu")}
                aria-pressed={tab === "menu"}
                className={`border-b-2 transition-colors ${tab === "menu" ? "border-[#333] bg-[#dedcde]" : "border-transparent"}`}
              >
                Menu
              </button>
              <button
                type="button"
                onClick={() => setTab("categories")}
                aria-pressed={tab === "categories"}
                className={`border-b-2 transition-colors ${tab === "categories" ? "border-[#333] bg-[#dedcde]" : "border-transparent"}`}
              >
                Categories
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid place-items-center bg-[#222] text-white"
              >
                <MenuIcon close />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              {tab === "menu" ? (
                <>
                  {menuLinks.map((item, index) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-[51px] items-center border-b border-gray-200 px-5 text-sm transition-colors hover:text-[#e95721] ${index === 0 ? "font-medium text-[#e95721]" : ""}`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="border-b border-gray-200 px-5 py-5 text-sm leading-7">
                    <p className="mb-1 font-medium">Need Help?</p>
                    <a href="mailto:admin@gmail.com" className="block">
                      Email: <strong>admin@gmail.com</strong>
                    </a>
                    <a href="tel:+001145890215" className="block">
                      Phone: <strong>+001 145 890 215</strong>
                    </a>
                  </div>
                  <button
                    type="button"
                    className="flex min-h-12 w-full items-center gap-2 border-b border-gray-200 px-5 text-sm"
                  >
                    <span className="text-base" aria-hidden="true">
                      🇧🇩
                    </span>{" "}
                    BDT{" "}
                    <span className="text-gray-500">
                      <ChevronDown />
                    </span>
                  </button>
                  <button
                    type="button"
                    className="flex min-h-12 w-full items-center gap-2 border-b border-gray-200 px-5 text-sm"
                  >
                    English{" "}
                    <span className="text-gray-500">
                      <ChevronDown />
                    </span>
                  </button>
                </>
              ) : (
                categories.map((category) => {
                  const expanded = expandedCategory === category.name;
                  return (
                    <div
                      key={category.name}
                      className="border-b border-gray-200"
                    >
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() =>
                          setExpandedCategory(expanded ? null : category.name)
                        }
                        className="flex min-h-[51px] w-full items-center justify-between px-5 text-left text-sm"
                      >
                        {category.name}
                        <Chevron open={expanded} />
                      </button>
                      {expanded && (
                        <div className="bg-[#f8f7f8] py-1">
                          {category.links.map((item) => (
                            <Link
                              key={item}
                              href={`/collections/${item.toLowerCase().replaceAll(" ", "-")}`}
                              onClick={() => setOpen(false)}
                              className="block min-h-10 px-8 py-2.5 text-sm text-[#555] hover:text-[#e95721]"
                            >
                              {item}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
