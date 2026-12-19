import Link from "next/link";

const footerGroups = [
  { title: "Company", links: ["About Us", "Cook’s", "History", "News Room"] },
  {
    title: "Products",
    links: [
      "Product Support",
      "Checkout",
      "Shopping Cart",
      "Wishlist",
      "Custom Links",
      "Redeem Voucher",
    ],
  },
  { title: "Profile", links: ["Amy Lester", "Basket", "SignOut"] },
  { title: "Language", links: ["English", "Chinese", "French", "Norwegian"] },
];

const benefits = [
  {
    title: "Free Shipping",
    subtitle: "Orders over $ 99.00",
    icon: (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="h-7 w-7"
      >
        <path
          d="M3 8h17v14H3zM20 13h5l4 5v4h-9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle
          cx="9"
          cy="24"
          r="2.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="24"
          cy="24"
          r="2.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    title: "90 Days Return",
    subtitle: "Secure & trustworthy",
    icon: (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="h-7 w-7"
      >
        <path
          d="M7 11a11 11 0 1 1-1 9M7 5v6h6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Support Team",
    subtitle: "Resolve 48 hours query",
    icon: (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="h-7 w-7"
      >
        <circle cx="16" cy="9" r="5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M6 28v-3a10 10 0 0 1 20 0v3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Secure Checkout",
    subtitle: "Order & transaction team",
    icon: (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="h-7 w-7"
      >
        <path
          d="M16 3 27 7v8c0 7-4.7 11.5-11 14-6.3-2.5-11-7-11-14V7l11-4Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="m11.5 16 3 3 6-7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-3.5 w-3.5"
    >
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.1h2.8v7.7h3.4Z" />
    </svg>
  );
}
function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-3.5 w-3.5"
    >
      <path d="M18.9 3H22l-6.8 7.8L23.2 21h-6.3L12 14.8 6.5 21H3.4l7.3-8.4L2.8 3h6.5l4.5 5.9L18.9 3Zm-1.1 16h1.7L8.3 4.9H6.5L17.8 19Z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-3.5 w-3.5"
    >
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}
function YoutubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-3.5 w-3.5"
    >
      <path d="M22 7.2a2.8 2.8 0 0 0-2-2C18.2 4.7 12 4.7 12 4.7s-6.2 0-8 .5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1.5 12a29 29 0 0 0 .5 4.8 2.8 2.8 0 0 0 2 2c1.8.5 8 .5 8 .5s6.2 0 8-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22.5 12a29 29 0 0 0-.5-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#30231d] text-white">
      <section
        aria-label="Shopping benefits"
        className="border-b border-white/[0.04]"
      >
        <div className="mx-auto grid max-w-[1120px] lg:max-w-[1200px] grid-cols-1 gap-7 px-4 py-8 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:py-9">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex items-center gap-7">
              <span className="shrink-0 text-[#69aa32]">{benefit.icon}</span>
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wide">
                  {benefit.title}
                </h2>
                <p className="mt-1.5 text-xs text-white/60">
                  {benefit.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto grid max-w-[1120px] lg:max-w-[1200px] grid-cols-2 gap-x-8 gap-y-9 px-4 py-12 sm:grid-cols-3 md:grid-cols-5 md:gap-8 md:py-16">
        {footerGroups.map((group) => (
          <section key={group.title}>
            <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.14em]">
              {group.title}
            </h2>
            <ul className="space-y-2.5">
              {group.links.map((link) => (
                <li key={link}>
                  <Link
                    href={`/${link.toLowerCase().replaceAll(" ", "-")}`}
                    className="text-xs text-white/65 transition-colors hover:text-white"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="col-span-2 sm:col-span-3 md:col-span-1">
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.14em]">
            Newsletter
          </h2>
          <form
            action="#"
            className="flex h-9 max-w-[280px] items-center rounded-full bg-white p-1"
          >
            <input
              type="email"
              name="email"
              placeholder="Email"
              aria-label="Email address"
              className="min-w-0 flex-1 bg-transparent px-3 text-xs text-[#30231d] outline-none placeholder:text-gray-400"
            />
            <button
              type="submit"
              aria-label="Subscribe to newsletter"
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#69aa32] text-white"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <path
                  d="M3.5 10h12m0 0-5-5m5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>
          <div className="mt-4 flex gap-3">
            {[
              { name: "Facebook", icon: <FacebookIcon /> },
              { name: "X", icon: <XIcon /> },
              { name: "Instagram", icon: <InstagramIcon /> },
              { name: "YouTube", icon: <YoutubeIcon /> },
            ].map((social) => (
              <Link
                href="#"
                aria-label={social.name}
                key={social.name}
                className="grid h-9 w-9 place-items-center rounded-full bg-[#f05a10] text-white transition-colors hover:bg-[#d94a0b]"
              >
                {social.icon}
              </Link>
            ))}
          </div>
        </section>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1120px] lg:max-w-[1200px] flex-col items-center justify-between gap-5 px-4 py-6 sm:flex-row">
          <p className="text-[10px] font-bold uppercase tracking-[0.17em]">
            Copyright © 2021 Topmarket
          </p>
          <div
            className="flex items-center gap-2"
            aria-label="Accepted payment methods"
          >
            <span className="rounded-sm bg-white px-2 py-1 text-[9px] font-black italic text-[#173b8c]">
              VISA
            </span>
            <span className="flex rounded-sm bg-white px-2 py-1">
              <i className="h-3 w-3 rounded-full bg-[#ed1c24]" />
              <i className="-ml-1 h-3 w-3 rounded-full bg-[#f6a800]/90" />
            </span>
            <span className="rounded-sm bg-[#236ea7] px-2 py-1 text-[8px] font-bold text-white">
              AMEX
            </span>
            <span className="rounded-sm bg-white px-2 py-1 text-[8px] font-bold italic text-[#173b8c]">
              PayPal
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
