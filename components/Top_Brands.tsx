import Image from "next/image";

const brands = [
  { name: "Zara", src: "/top-brands/zara.jpg", width: 111, height: 55 },
  { name: "Vogue", src: "/top-brands/vogue.jpg", width: 170, height: 55 },
  { name: "Mango", src: "/top-brands/mango.jpg", width: 266, height: 55 },
  { name: "Flair", src: "/top-brands/flair.jpg", width: 114, height: 55 },
  { name: "Adidas", src: "/top-brands/adidas.jpg", width: 198, height: 55 },
];

export default function Top_Brands() {
  return (
    <section aria-labelledby="popular-brands-heading" className="bg-white px-4 py-8 sm:py-10">
      <div className="mx-auto max-w-[1054px] lg:max-w-[1200px]">
        <header className="mb-5 text-center sm:mb-6">
          <p className="text-[9px] font-medium uppercase tracking-wide text-[#69a832]">Latest Brands</p>
          <h2 id="popular-brands-heading" className="mt-1 text-2xl font-semibold text-[#111] sm:text-[28px]">Popular Brands</h2>
        </header>

        <div className="grid grid-cols-2 items-center justify-items-center gap-5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-7">
          {brands.map((brand) => (
            <div key={brand.name} className="flex h-12 w-full items-center justify-center">
              <Image
                src={brand.src}
                alt={brand.name}
                width={brand.width}
                height={brand.height}
                sizes="(max-width: 639px) 40vw, (max-width: 1023px) 26vw, 18vw"
                className="h-10 w-auto max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
