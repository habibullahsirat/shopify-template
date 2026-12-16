import Image from "next/image";

const products = [
  {
    image: "/women-shop/black-bag.jpg",
    alt: "Black chain-strap handbag",
    name: "Morbi nec felis vitae enim …",
    price: "£190.00",
    rating: 3.5,
    colors: ["#f3bf23", "#ef7b22", "#d93732", "#43a367"],
  },
  {
    image: "/women-shop/backpack.jpg",
    alt: "Brown roll-top backpack",
    badge: "-23%",
    name: "Nisi ut aliquip ex ea comm…",
    price: "£204.00",
    oldPrice: "£265.00",
    rating: 3,
    colors: ["#4d7fbd", "#f3bf23", "#d93732"],
  },
  {
    image: "/women-shop/mint-blazer.jpg",
    alt: "Mint green women's blazer",
    name: "Labore et dolore magna ali…",
    price: "£132.00",
    rating: 4,
    colors: ["#43b8c3", "#ef7b22"],
  },
  {
    image: "/women-shop/pink-bag.jpg",
    alt: "Pink shoulder bag with tan clasp",
    badge: "-23%",
    name: "Sed do eiusmod tempor in…",
    price: "£187.00",
    oldPrice: "£244.00",
    rating: 5,
    colors: ["#9366b7", "#171717", "#ffffff"],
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

export default function Women_Shop() {
  return (
    <section aria-label="Shop women's collection" className="bg-white px-4 py-8 sm:py-10">
      <div className="mx-auto grid max-w-[1054px] lg:max-w-[1200px] grid-cols-1 items-start gap-5 md:grid-cols-[232px_minmax(0,1fr)] md:gap-6">
        <div className="relative mx-auto aspect-[0.551/1] w-full max-w-[300px] overflow-hidden rounded-[12px] md:mx-0 md:max-w-none">
          <Image
            src="/women-shop/women-banner.jpg"
            alt="Best of women — shop now"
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
                <h2 className="mt-3 truncate text-center text-xs text-[#222]">{product.name}</h2>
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
