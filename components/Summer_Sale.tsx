import Image from "next/image";

const saleBanners = [
  {
    src: "/summer-sale/summer.jpg",
    alt: "Summer sale",
  },
  {
    src: "/summer-sale/up-to-30.jpg",
    alt: "Up to 30 percent off",
  },
];

export default function Summer_Sale() {
  return (
    <section
      aria-label="Summer sale promotions"
      className="bg-white px-4 py-6 sm:py-8"
    >
      <div className="mx-auto grid max-w-[1054px] lg:max-w-[1200px] grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-[26px]">
        {saleBanners.map((banner) => (
          <div
            key={banner.src}
            className="relative aspect-[2.758/1] overflow-hidden"
          >
            <Image
              src={banner.src}
              alt={banner.alt}
              fill
              sizes="(max-width: 639px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
