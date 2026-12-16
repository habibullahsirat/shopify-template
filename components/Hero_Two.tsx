import Image from "next/image";

const banners = [
  { src: "/hero-two/men.jpg", alt: "Retro men's clothing — shop now" },
  { src: "/hero-two/shoes.jpg", alt: "Garconne shoes — shop now" },
  { src: "/hero-two/bag.jpg", alt: "Grunge bag — shop now" },
  { src: "/hero-two/accessories.jpg", alt: "Grunge accessories — shop now" },
];

export default function Hero_Two() {
  return (
    <section
      aria-label="Shop by collection"
      className="bg-white px-4 py-6 sm:py-8"
    >
      <div className="mx-auto grid max-w-[1054px] lg:max-w-[1200px] grid-cols-1 gap-5 md:grid-cols-[1fr_2.08fr] md:gap-[26px]">
        <div className="relative aspect-[0.807/1] overflow-hidden rounded-[14px]">
          <Image
            src="/hero-two/women.jpg"
            alt="Trendy women's clothing — shop now"
            fill
            priority
            sizes="(max-width: 767px) 100vw, 32vw"
            className="object-cover"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-[26px]">
          {banners.map((banner) => (
            <div
              key={banner.src}
              className="relative aspect-[1.725/1] overflow-hidden rounded-[14px]"
            >
              <Image
                src={banner.src}
                alt={banner.alt}
                fill
                sizes="(max-width: 767px) 50vw, 32vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
