import Image from "next/image";
import Link from "next/link";

const categories = ["All", "Clothing", "Shoe", "Bag", "Accessories"];

const products = [
  {
    image: "/flash-sale/boots.jpg",
    alt: "Cream ankle boots",
    name: "At maximus nisl suscipit posuere",
    price: "Tk 29,900.00",
    rating: 4.5,
    colors: ["#dc3038", "#4e80c6", "#f0bb20"],
  },
  {
    image: "/flash-sale/cap.jpg",
    alt: "Mustard yellow baseball cap",
    badge: "-22%",
    name: "Cillum dolore eu fugiat nulla pari…",
    price: "Tk 25,300.00",
    oldPrice: "Tk 32,800.00",
    rating: 4.5,
    colors: ["#ffffff", "#8b5a2b", "#f0bb20"],
  },
  {
    image: "/hero-two/shoes.jpg",
    alt: "Neutral colored women's shoes",
    badge: "-22%",
    name: "Class aptent taciti sociosqu ad",
    price: "Tk 6,400.00",
    oldPrice: "Tk 8,300.00",
    rating: 5,
    colors: ["#4e80c6", "#dc3038"],
  },
  {
    image: "/hero-two/bag.jpg",
    alt: "Women's handbag",
    badge: "-22%",
    name: "Consectetur adipiscing elit",
    price: "Tk 17,100.00",
    oldPrice: "Tk 22,200.00",
    rating: 4,
    colors: ["#171717", "#8c8c8c", "#c4c4c4"],
  },
  {
    image: "/flash-sale/sunglasses.jpg",
    alt: "Rose tinted sunglasses",
    name: "Cras pharetra mi tristique sapien",
    price: "Tk 15,600.00",
    rating: 5,
    colors: ["#eca1b8", "#4e80c6"],
  },
];

function Rating({ rating }: { rating: number }) {
  return (
    <div className="flex justify-center text-[17px] leading-none tracking-[-1px] text-[#f3b500]" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} aria-hidden="true">{index < Math.floor(rating) ? "★" : index < rating ? "◐" : "☆"}</span>
      ))}
    </div>
  );
}

export default function Featured_Products() {
  return (
    <section aria-labelledby="featured-products-heading" className="bg-white px-4 py-10 sm:py-12">
      <div className="mx-auto max-w-[1170px] lg:max-w-[1200px]">
        <div className="mb-6 flex flex-col gap-5 sm:mb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-wide text-[#69a832]">Future Product</p>
            <h2 id="featured-products-heading" className="mt-1 text-2xl font-semibold text-[#111] sm:text-[28px]">Top Best Selling Products</h2>
          </div>
          <nav aria-label="Product categories" className="flex flex-wrap items-center gap-x-7 gap-y-2 sm:gap-x-10">
            {categories.map((category, index) => (
              <Link key={category} href={`/products?category=${encodeURIComponent(category.toLowerCase())}`} className={`text-sm ${index === 0 ? "text-[#e65022]" : "text-[#303030] hover:text-[#e65022]"}`}>
                {category}
              </Link>
            ))}
          </nav>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-3">
          {products.map((product) => (
            <article key={product.image} className="card-hover min-w-0">
              <div className="relative">
                {product.badge && (
                  <span className="absolute left-1/2 top-0 z-10 grid h-[46px] w-[46px] -translate-x-1/2 place-items-center rounded-full bg-[#f25116] text-xs font-semibold text-white">
                    {product.badge}
                  </span>
                )}
                <div className="relative h-[190px] w-full sm:h-[205px]">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 20vw"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="mt-2">
                <Rating rating={product.rating} />
                <h3 className="mt-3 truncate text-center text-xs text-[#222]">{product.name}</h3>
                <div className="mt-2 flex min-h-5 flex-wrap items-center justify-center gap-x-2 text-sm">
                  <span className="font-medium text-[#e95721]">{product.price}</span>
                  {product.oldPrice && <del className="text-xs text-[#888]">{product.oldPrice}</del>}
                </div>
                <div className="mt-2 flex h-4 items-center justify-center gap-2" aria-label="Available colors">
                  {product.colors.map((color, index) => (
                    <span key={`${color}-${index}`} className="h-2.5 w-2.5 rounded-full border border-black/10" style={{ backgroundColor: color }} />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
