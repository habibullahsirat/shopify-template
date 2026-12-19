"use client";

import { useState } from "react";

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-[21px] w-[21px]"
    >
      <circle
        cx="10.8"
        cy="10.8"
        r="6.8"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="m16 16 4.2 4.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function MobileSearch() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close search" : "Open search"}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="grid h-8 w-8 shrink-0 place-items-center text-white transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden"
      >
        <SearchIcon />
      </button>
      {open && (
        <form
          action="/search"
          className="mobile-search-in absolute left-0 right-0 top-full z-[70] flex h-14 items-center gap-2 bg-white px-4 shadow-md lg:hidden"
        >
          <input
            autoFocus
            name="q"
            placeholder="Search for products"
            aria-label="Search for products"
            className="h-10 min-w-0 flex-1 rounded-full border border-gray-200 px-4 text-sm text-[#222] outline-none focus:border-[#69a931]"
          />
          <button
            type="submit"
            aria-label="Search"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#69a931] text-white"
          >
            <SearchIcon />
          </button>
        </form>
      )}
    </>
  );
}
