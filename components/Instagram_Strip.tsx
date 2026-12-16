import Image from "next/image";

const posts = [
  { src: "/instagram-strip/bag.jpg", alt: "White handbag against a yellow background" },
  { src: "/instagram-strip/fashion.jpg", alt: "Model wearing a rose colored top" },
  { src: "/instagram-strip/heels.jpg", alt: "Black high heel shoe" },
  { src: "/instagram-strip/sunglasses.jpg", alt: "Model wearing sunglasses" },
  { src: "/instagram-strip/bracelets.jpg", alt: "Gold bracelets and red fashion" },
  { src: "/instagram-strip/clutch.jpg", alt: "White clutch bag" },
];

export default function Instagram_Strip() {
  return (
    <section aria-labelledby="instagram-heading" className="bg-white px-4 py-8 sm:py-10">
      <div className="mx-auto max-w-[1054px] lg:max-w-[1200px]">
        <h2 id="instagram-heading" className="mb-5 text-center text-2xl font-semibold text-[#171717] sm:mb-6 sm:text-[26px]">
          Instagram #TOPMARKET
        </h2>
        <div className="relative">
          <div className="grid grid-cols-2 overflow-hidden sm:grid-cols-3 md:grid-cols-6">
            {posts.map((post) => (
              <div key={post.src} className="relative aspect-square">
                <Image
                  src={post.src}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 639px) 50vw, (max-width: 767px) 33vw, 17vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#333] shadow-[0_4px_16px_rgba(0,0,0,0.12)] sm:h-[72px] sm:w-[72px]">
            <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 sm:h-8 sm:w-8">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
