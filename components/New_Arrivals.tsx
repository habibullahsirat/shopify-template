import Image from "next/image";
import Link from "next/link";

export default function New_Arrivals() {
  return (
    <section aria-label="New arrivals" className="bg-white px-4 py-6 sm:py-8">
      <div className="mx-auto max-w-[1054px] lg:max-w-[1200px]">
        <Link
          href="/products?collection=new-arrivals"
          aria-label="See the whole new arrivals collection"
          className="card-hover relative block aspect-[5.63/1] overflow-hidden rounded-[12px]"
        >
          <Image
            src="/new-arrivals/collection-banner.jpg"
            alt=""
            fill
            sizes="(max-width: 1086px) 100vw, 1054px"
            className="object-cover transition-transform duration-300 hover:scale-[1.01]"
          />
        </Link>
      </div>
    </section>
  );
}
