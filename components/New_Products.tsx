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
            <article key={product.image} className="min-w-0">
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
                </div>
              </div>

              <div className="mt-4">
                <Rating rating={product.rating} />
                <h3 className="mt-3 truncate text-center text-xs text-[#222]">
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
