import Image from "next/image";

export default function Winter_Sale() {
  return (
    <section aria-label="Fall and winter clearance sale" className="bg-white px-4 py-6 sm:py-8">
      <div className="relative mx-auto aspect-[6.93/1] max-w-[1054px] lg:max-w-[1200px] overflow-hidden rounded-[12px]">
        <Image
          src="/winter-sale/clearance-banner.jpg"
          alt="Fall and winter clearance: get up to 50% off"
          fill
          sizes="(max-width: 1086px) 100vw, 1054px"
          className="object-cover"
        />
      </div>
    </section>
  );
}
