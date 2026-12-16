import Image from "next/image";

export default function Spring_Sale() {
  return (
    <section aria-label="Spring and summer flash sale" className="bg-white px-4 py-6 sm:py-8">
      <div className="relative mx-auto aspect-[6.93/1] max-w-[1054px] lg:max-w-[1200px] overflow-hidden rounded-[12px]">
        <Image
          src="/spring-sale/flash-sale-banner.jpg"
          alt="Spring–Summer 2021 flash sale"
          fill
          sizes="(max-width: 1086px) 100vw, 1054px"
          className="object-cover"
        />
      </div>
    </section>
  );
}
