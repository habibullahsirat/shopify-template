import Link from "next/link";
import Image from "next/image";
import CategoryMegaMenu from "@/components/shared/CategoryMegaMenu";
import MobileMenu from "@/components/shared/MobileMenu";
import MobileSearch from "@/components/shared/MobileSearch";

const navLinks = ["Home", "Shop", "Page", "Blog", "Contact Us", "About Us"];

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

const actions = [
  { label: "Account", href: "/account", icon: <UserIcon /> },
  { label: "Wishlist", href: "/wishlist", icon: <HeartIcon />, count: "0" },
  { label: "Compare", href: "/compare", icon: <CompareIcon />, count: "0" },
  { label: "Cart", href: "/cart", icon: <CartIcon />, count: "0" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full text-white">
      <div className="hidden bg-[#d94a0b] text-[11px] sm:text-xs lg:block">
        <div className="mx-auto flex min-h-10 max-w-[1120px] lg:max-w-[1200px] items-center justify-between gap-3 px-4">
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
              aria-label="Currency: BDT"
            >
              <span className="relative inline-flex h-3 w-5 items-center justify-center rounded-[1px] bg-[#006a4e]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f42a41]" />
              </span>{" "}
              BDT{" "}
              <span className="text-white/70">
                <ChevronDownIcon />
              </span>
            </button>
            <button
              type="button"
              className="flex items-center gap-1"
              aria-label="Language: English"
            >
              English{" "}
              <span className="text-white/70">
                <ChevronDownIcon />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="relative bg-[#f35a0b]">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-0 px-3 py-3 sm:px-4 lg:max-w-[1200px] lg:gap-5 lg:py-3.5">
          <MobileMenu />

          <Link href="/" className="shrink-0" aria-label="Top Market home">
            <Image
              src="/top-market-logo.svg"
              alt="Top Market"
              width={509}
              height={102}
              unoptimized
              priority
              className="h-auto w-[118px] min-[390px]:w-[130px] sm:w-[150px] lg:w-[180px]"
            />
          </Link>

          <MobileSearch />

          <form
            action="/search"
            className="hidden h-[38px] min-w-0 flex-1 items-center overflow-hidden rounded-full bg-white text-[#222] lg:flex"
          >
            <input
              name="q"
              placeholder="Search For Products"
              className="min-w-0 flex-1 px-5 text-xs outline-none placeholder:text-gray-400"
              aria-label="Search for products"
            />
            <label className="flex h-full items-center gap-2 border-l border-gray-100 px-4 text-xs whitespace-nowrap">
              All Categories{" "}
              <span className="text-gray-500">
                <ChevronDownIcon />
              </span>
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

          <div className="flex shrink-0 items-center gap-1 lg:hidden">
            {[actions[0], actions[1], actions[3]].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="relative grid h-8 w-8 place-items-center text-white transition-opacity hover:opacity-75"
              >
                <span className="[&>svg]:h-5 [&>svg]:w-5">{item.icon}</span>
                {item.count !== undefined && (
                  <span className="absolute right-0 top-0 grid h-3.5 min-w-3.5 place-items-center rounded-full bg-[#68c443] px-1 text-[9px] font-bold leading-none text-white">
                    {item.count}
                  </span>
                )}
              </Link>
            ))}
          </div>

          <div className="hidden shrink-0 items-center gap-3 sm:gap-5 lg:flex">
            {actions.map((item) => (
              <Link
                key={item.label}
                href={item.href}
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
      </div>

      <nav
        aria-label="Main navigation"
        className="hidden bg-[#ec5609] lg:block"
      >
        <div className="mx-auto flex max-w-[1120px] lg:max-w-[1200px] items-stretch justify-between px-4">
          <CategoryMegaMenu />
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
            href="/promotions"
            className="hidden shrink-0 items-center gap-2 py-3 pl-3 text-xs lg:flex"
          >
            <span className="text-base">🎁</span> Big promotion now!
          </Link>
        </div>
      </nav>
    </header>
  );
}
