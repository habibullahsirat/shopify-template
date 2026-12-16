import Image from "next/image";

const banners = [
  {
    src: "/two-sided/spring-collection.jpg",
    alt: "Spring collection bag sale: 30 percent off",
  },
  {
    src: "/two-sided/womens-trend.jpg",
    alt: "Women's trend 2021",
  },
];

export default function Two_Sided() {
  return (
    <section aria-label="Featured collection promotions" className="bg-white px-4 py-6 sm:py-8">
      <div className="mx-auto grid max-w-[1054px] lg:max-w-[1200px] grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-[26px]">
        {banners.map((banner) => (
          <div key={banner.src} className="relative aspect-[2.743/1] overflow-hidden rounded-[12px]">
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
