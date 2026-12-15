import Image from "next/image";
import Link from "next/link";

const products = [
  {
    image: "/new-products/pink-top.jpg",
    alt: "Pink ruffle strap top",
    badge: "NEW",
    name: "Deserunt mollit anim id est labo…",
    price: "£231.00",
    rating: 3,
    colors: ["#151515", "#8b5a2b", "#999999"],
  },
  {
    image: "/new-products/backpack.jpg",
    alt: "Brown roll-top backpack",
    badge: "-23%",
    name: "Nisi ut aliquip ex ea commodo …",
    price: "£204.00",
    oldPrice: "£265.00",
    rating: 3,
    colors: ["#4d7fbd", "#f3bf23", "#d93732"],
  },
  {
    image: "/new-products/shorts.jpg",
    alt: "Beige drawstring shorts",
    badge: "NEW",
    name: "Viverra est a bibendum metus",
    price: "£183.00",
    rating: 3,
    colors: ["#47a568", "#ffffff", "#d93732"],
  },
  {
    image: "/new-products/sweatshirt.jpg",
    alt: "Pink sweatshirt",
    badge: "NEW",
    name: "Phasellus bibendum turpis ut ip…",
    price: "£79.00",
    rating: 3,
    colors: ["#f3bf23", "#171717", "#ffffff"],
  },
  {
    image: "/new-products/round-bag.jpg",
    alt: "Round red handbag",
    badge: "-23%",
    name: "Lacinia quis posuere ut",
    price: "£133.00",
    oldPrice: "£173.00",
    rating: 3,
    colors: ["#e9a3b8", "#9366b7", "#43a367"],
  },
];

function Rating({ rating }: { rating: number }) {
  return (
    <div
      className="flex justify-center text-[17px] leading-none tracking-[-1px] text-[#f3b800]"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} aria-hidden="true">
          {index < rating ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
}

export default function New_Products() {
  return (
    <section
      aria-labelledby="new-products-title"
      className="bg-white px-4 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1054px]">
        <div className="mb-7 text-center sm:mb-8">
          <p className="text-[9px] font-medium uppercase tracking-wide text-[#69a832]">
            Best Fashion Deals
          </p>
          <h2
            id="new-products-title"
            className="mt-2 text-2xl font-semibold text-[#111] sm:text-[28px]"
          >
            New Products
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-5">
          {products.map((product) => (
            <article key={product.image} className="group relative min-w-0 rounded-sm bg-white pb-2 transition duration-300 hover:z-20 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.13)] focus-within:z-20">
              <div className="relative">
                <span
                  className={`absolute left-[8%] top-0 z-10 grid h-[42px] w-[42px] place-items-center rounded-full text-xs font-medium text-white ${product.badge === "NEW" ? "bg-[#69aa32]" : "bg-[#f15b1a]"}`}
                >
                  {product.badge}
                </span>
                <div className="relative h-[145px] w-full sm:h-[155px]">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 20vw"
                    className="object-contain"
                  />
                  <div className="absolute left-2 top-2 flex flex-col gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                    <Link href="/wishlist" aria-label={`Add ${product.name} to wishlist`} className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#d85a1b] shadow-sm transition-colors hover:bg-[#d85a1b] hover:text-white">
                      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4"><path d="M20.8 8.8c0 5.1-8.8 11-8.8 11s-8.8-5.9-8.8-11A4.8 4.8 0 0 1 12 6.4a4.8 4.8 0 0 1 8.8 2.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
                    </Link>
                    <Link href={`/products?compare=${encodeURIComponent(product.name)}`} aria-label={`Compare ${product.name}`} className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#d85a1b] shadow-sm transition-colors hover:bg-[#d85a1b] hover:text-white">
                      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4"><path d="M4 7h15m0 0-4-4m4 4-4 4M20 17H5m0 0 4-4m-4 4 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </Link>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <Rating rating={product.rating} />
                <h3 className="mt-3 truncate text-center text-xs text-[#222] transition-colors group-hover:text-[#d85a1b]">
                  {product.name}
                </h3>
                <div className="mt-2 flex min-h-5 items-center justify-center gap-2 text-sm">
                  <span className="font-semibold text-[#d85a1b]">
                    {product.price}
                  </span>
                  {product.oldPrice && (
                    <del className="text-xs text-[#888]">
                      {product.oldPrice}
                    </del>
                  )}
                </div>
                <div
                  className="mt-1.5 flex h-4 items-center justify-center gap-2"
                  aria-label="Available colors"
                >
                  {product.colors.map((color, index) => (
                    <span
                      key={`${color}-${index}`}
                      className="h-2.5 w-2.5 rounded-full border border-black/10"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              <div className="absolute inset-x-0 top-full grid -translate-y-2 grid-cols-2 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <Link href={`/cart?add=${encodeURIComponent(product.name)}`} aria-label={`Add ${product.name} to cart`} className="grid h-9 place-items-center border-r border-white/30 bg-[#ec580d] text-white hover:bg-[#d94c05]">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4"><path d="M3 4h2l2 12h11l3-8H6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><circle cx="9" cy="20" r="1" fill="currentColor" /><circle cx="17" cy="20" r="1" fill="currentColor" /></svg>
                </Link>
                <Link href={`/products?view=${encodeURIComponent(product.name)}`} aria-label={`View ${product.name}`} className="grid h-9 place-items-center bg-[#ec580d] text-white hover:bg-[#d94c05]">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6" /></svg>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/products"
            className="inline-flex h-10 min-w-[195px] items-center justify-center rounded-full border border-[#d5d5d5] px-6 text-[11px] font-medium uppercase text-[#222] transition-colors hover:border-[#d85a1b] hover:text-[#d85a1b]"
          >
            + See All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
