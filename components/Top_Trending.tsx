import Image from "next/image";

const products = [
  {
    image: "/top-trending/glasses.jpg",
    alt: "Tortoiseshell sunglasses",
    badge: "-32%",
    name: "Nulla nibh quam commodo…",
    price: "£230.00",
    oldPrice: "£299.00",
    rating: 5,
    colors: ["#4d7fbd", "#ef7b22", "#f2be25", "#d93732"],
  },
  {
    image: "/top-trending/cap.jpg",
    alt: "Mustard yellow baseball cap",
    badge: "-22%",
    name: "Cillum dolore eu fugiat null…",
    price: "£158.00",
    oldPrice: "£205.00",
    rating: 4,
    colors: ["#ffffff", "#8b5a2b", "#f2be25"],
  },
  {
    image: "/top-trending/shirt.jpg",
    alt: "Coral red T-shirt",
    name: "Reprehenderit in voluptate …",
    price: "£116.00",
    rating: 5,
    colors: ["#171717", "#9366b7", "#ef7b22"],
  },
  {
    image: "/top-trending/blue-glasses.jpg",
    alt: "Blue tinted sunglasses",
    name: "Duis aute irure dolor in",
    price: "£220.00",
    rating: 4,
    colors: ["#43b8c3", "#43a367", "#4d7fbd"],
  },
];

function Rating({ rating }: { rating: number }) {
  return (
    <div className="flex justify-center text-[17px] leading-none tracking-[-1px] text-[#f3b500]" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} aria-hidden="true">{index < rating ? "★" : "☆"}</span>
      ))}
    </div>
  );
}

export default function Top_Trending() {
  return (
    <section aria-labelledby="top-trending-heading" className="bg-white px-4 py-4 sm:py-5">
      <div className="mx-auto max-w-[1054px] lg:max-w-[1200px]">
        <header className="mb-6 text-center sm:mb-7">
          <p className="text-[9px] font-medium uppercase tracking-wide text-[#69a832]">Future Product</p>
          <h2 id="top-trending-heading" className="mt-1 text-2xl font-semibold text-[#111] sm:text-[28px]">Top Trending</h2>
        </header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-[232px_minmax(0,1fr)] md:gap-6">
          <div className="relative mx-auto aspect-[0.553/1] w-full max-w-[300px] overflow-hidden rounded-[12px] md:mx-0 md:max-w-none">
            <Image
              src="/top-trending/mens-banner.jpg"
              alt="Best of men's fashion — shop now"
              fill
              sizes="(max-width: 767px) 80vw, 232px"
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4 sm:gap-x-3">
            {products.map((product) => (
              <article key={product.image} className="card-hover min-w-0">
                <div className="relative">
                  {product.badge && (
                    <span className="absolute left-1/2 top-0 z-10 grid h-[42px] w-[42px] -translate-x-1/2 place-items-center rounded-full bg-[#f15b1a] text-xs font-semibold text-white">
                      {product.badge}
                    </span>
                  )}
                  <div className="relative h-[155px] w-full sm:h-[165px]">
                    <Image
                      src={product.image}
                      alt={product.alt}
                      fill
                      sizes="(max-width: 639px) 50vw, (max-width: 767px) 25vw, 20vw"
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
      </div>
    </section>
  );
}
