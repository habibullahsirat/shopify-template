import Image from "next/image";

const sideBanners = [
  { src: "/hero/handbags.jpg", alt: "Shop online exclusives: handbags" },
  { src: "/hero/collection.jpg", alt: "New trend collection" },
  { src: "/hero/fashion-sale.jpg", alt: "New collection: sale off 50 percent" },
];

export default function Hero() {
  return (
    <section
      aria-label="Featured promotions"
      className="bg-white px-4 py-6 sm:py-8"
    >
      <div className="mx-auto grid max-w-[1054px] grid-cols-1 gap-4 md:grid-cols-[2.08fr_1fr] md:gap-6">
        <div className="overflow-hidden rounded-[14px] bg-white shadow-[0_12px_30px_rgba(0,0,0,0.06)]">
          <div className="relative aspect-[2.166/1] w-full">
            <Image
              src="/hero/main-sale.jpg"
              alt="Up to 75% off with free shipping"
              fill
              priority
              sizes="(max-width: 767px) 100vw, 66vw"
              className="object-cover"
            />
          </div>
          <div className="flex h-[66px] items-center justify-between px-5 sm:px-6">
            <div
              className="flex items-center gap-2.5"
              aria-label="Slide 1 of 3"
            >
              <span className="grid h-[18px] w-[18px] place-items-center rounded-full border border-[#ef5b19]">
                <span className="h-2 w-2 rounded-full bg-[#ef5b19]" />
              </span>
              <span className="h-[9px] w-[9px] rounded-full bg-[#eeeeee]" />
              <span className="h-[9px] w-[9px] rounded-full bg-[#eeeeee]" />
            </div>
            <div className="flex gap-3">
              <span
                className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#333] shadow-[0_2px_12px_rgba(0,0,0,0.08)]"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                  <path
                    d="m15 5-7 7 7 7"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span
                className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#333] shadow-[0_2px_12px_rgba(0,0,0,0.08)]"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                  <path
                    d="m9 5 7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:grid-cols-1">
          {sideBanners.map((banner) => (
            <div
              key={banner.src}
              className="relative aspect-[2.85/1] overflow-hidden rounded-[14px]"
            >
              <Image
                src={banner.src}
                alt={banner.alt}
                fill
                sizes="(max-width: 767px) 100vw, 32vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
