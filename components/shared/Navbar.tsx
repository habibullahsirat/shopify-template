import Link from "next/link";

const navLinks = ["Home", "Shop", "Page", "Blog", "Contact Us", "About Us"];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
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

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-6 w-6">
      <circle
        cx="12"
        cy="7.5"
        r="3.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M5 21v-2a7 7 0 0 1 14 0v2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-6 w-6">
      <path
        d="M20.8 8.8c0 5.1-8.8 11-8.8 11s-8.8-5.9-8.8-11A4.8 4.8 0 0 1 12 6.4a4.8 4.8 0 0 1 8.8 2.4Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CompareIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-6 w-6">
      <path
        d="M4 7h15m0 0-4-4m4 4-4 4M20 17H5m0 0 4-4m-4 4 4 4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-6 w-6">
      <path
        d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 2-1.6L21 8H6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="20" r="1.3" fill="currentColor" />
      <circle cx="18" cy="20" r="1.3" fill="currentColor" />
    </svg>
  );
}

function MenuIcon() {
  return (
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

const actions = [
  { label: "Account", icon: <UserIcon /> },
  { label: "Wishlist", icon: <HeartIcon />, count: "0" },
  { label: "Compare", icon: <CompareIcon />, count: "0" },
  { label: "Cart", icon: <CartIcon />, count: "0" },
];

export default function Navbar() {
  return (
    <header className="w-full text-white">
      <div className="bg-[#d94a0b] text-[11px] sm:text-xs">
        <div className="mx-auto flex min-h-10 max-w-[1120px] items-center justify-between gap-3 px-4">
          <p className="hidden font-medium sm:block">
            LIKE THIS STORE? GET THE TOP MARKET THEME{" "}
            <Link href="/" className="underline underline-offset-2">
              GET IT ON THEMEFOREST
            </Link>
          </p>
          <div className="ml-auto flex items-center gap-3 sm:gap-7">
            <Link
              href="/"
              className="flex items-center gap-1.5 whitespace-nowrap"
            >
              <span aria-hidden="true">▣</span> Track Order
            </Link>
            <a href="mailto:admin@gmail.com" className="hidden sm:block">
              admin@gmail.com
            </a>
            <button
              type="button"
              className="hidden items-center gap-1 sm:flex"
              aria-label="Currency: GBP"
            >
              <span>🇬🇧</span> GBP <span className="text-white/70">⌄</span>
            </button>
            <button
              type="button"
              className="flex items-center gap-1"
              aria-label="Language: English"
            >
              English <span className="text-white/70">⌄</span>
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#f35a0b]">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-5 px-4 py-3.5">
          <Link
            href="/"
            className="shrink-0 text-[27px] font-black leading-none tracking-tight text-[#171717] sm:text-[33px]"
            aria-label="Top Market home"
          >
            TOP{" "}
            <span className="font-serif text-[30px] font-semibold italic tracking-normal text-white sm:text-[37px]">
              market
            </span>
          </Link>

          <form
            action="/search"
            className="hidden h-[38px] min-w-0 flex-1 items-center overflow-hidden rounded-full bg-white text-[#222] md:flex"
          >
            <input
              name="q"
              placeholder="Search For Products"
              className="min-w-0 flex-1 px-5 text-xs outline-none placeholder:text-gray-400"
              aria-label="Search for products"
            />
            <label className="flex h-full items-center gap-2 border-l border-gray-100 px-4 text-xs whitespace-nowrap">
              All Categories <span className="text-gray-500">⌄</span>
              <span className="sr-only">Category</span>
            </label>
            <button
              type="submit"
              aria-label="Search"
              className="mr-2 grid h-[30px] w-[30px] shrink-0 place-items-center rounded-full bg-[#69a931] text-white"
            >
              <SearchIcon />
            </button>
          </form>

          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            {actions.map((item) => (
              <Link
                key={item.label}
                href="/"
                className="relative flex min-w-8 flex-col items-center gap-1 text-[10px] leading-none sm:min-w-12 sm:text-xs"
              >
                <span className="relative">
                  {item.icon}
                  {item.count !== undefined && (
                    <span className="absolute -right-2 -top-1 grid h-3.5 min-w-3.5 place-items-center rounded-full bg-[#68a92f] px-1 text-[9px] font-bold text-white">
                      {item.count}
                    </span>
                  )}
                </span>
                <span className="hidden sm:block">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="px-4 pb-3 md:hidden">
          <form
            action="/search"
            className="flex h-10 items-center overflow-hidden rounded-full bg-white text-[#222]"
          >
            <input
              name="q"
              placeholder="Search for products"
              className="min-w-0 flex-1 px-4 text-sm outline-none placeholder:text-gray-400"
              aria-label="Search for products"
            />
            <button
              type="submit"
              aria-label="Search"
              className="mr-1.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#69a931] text-white"
            >
              <SearchIcon />
            </button>
          </form>
        </div>
      </div>

      <nav aria-label="Main navigation" className="bg-[#ec5609]">
        <div className="mx-auto flex max-w-[1120px] items-stretch justify-between px-4">
          <Link
            href="#"
            className="flex shrink-0 items-center gap-2 bg-[#df4d06] px-4 py-3 text-xs font-semibold uppercase tracking-wide sm:px-5"
          >
            <MenuIcon />
            <span className="hidden sm:inline">Shop by categories</span>
            <span className="sm:hidden">Categories</span>
            <span aria-hidden="true">⌄</span>
          </Link>
          <div className="flex flex-1 items-center justify-center gap-4 overflow-x-auto px-3 sm:gap-8">
            {navLinks.map((link, index) => (
              <Link
                key={link}
                href={
                  index === 0
                    ? "/"
                    : `/${link.toLowerCase().replaceAll(" ", "-")}`
                }
                className={`whitespace-nowrap py-3 text-[10px] uppercase tracking-wide sm:text-xs ${index === 0 ? "border-b border-white font-medium" : "hover:text-white/80"}`}
              >
                {link}
              </Link>
            ))}
          </div>
          <Link
            href="#"
            className="hidden shrink-0 items-center gap-2 py-3 pl-3 text-xs lg:flex"
          >
            <span className="text-base">♧</span> Big promotion now!
          </Link>
        </div>
      </nav>
    </header>
  );
}
