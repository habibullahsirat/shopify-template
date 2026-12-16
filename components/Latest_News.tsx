import Image from "next/image";
import Link from "next/link";

const articles = [
  {
    image: "/latest-news/style.jpg",
    alt: "Woman wearing sunglasses",
    title: "Quis ipsum suspendisse ultrices gravida. Risus commodo viverra…",
    categories: ["Design", "Fashion", "Lifestyle"],
  },
  {
    image: "/latest-news/accessories.jpg",
    alt: "Close-up of silver accessories against a yellow background",
    title: "Contrary to popular belief, Lorem Ipsum is not simply random text…",
    categories: ["Accessories", "Blog", "Minimal"],
  },
  {
    image: "/latest-news/sandals.jpg",
    alt: "Model wearing trousers and sandals",
    title: "Ut enim ad minim veniam, quis nostrud exercitation ullamco…",
    categories: ["Blog", "Fashion", "News"],
  },
  {
    image: "/latest-news/lifestyle.jpg",
    alt: "Woman relaxing with a brown handbag",
    title: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua…",
    categories: ["Admin", "Lifestyle", "Summer"],
  },
];

export default function Latest_News() {
  return (
    <section aria-labelledby="latest-news-heading" className="bg-white px-4 py-8 sm:py-10">
      <div className="mx-auto max-w-[1054px] lg:max-w-[1200px]">
        <header className="mb-7 text-center sm:mb-8">
          <p className="text-[9px] font-medium uppercase tracking-wide text-[#69a832]">Best Fashion Deals</p>
          <h2 id="latest-news-heading" className="mt-1 text-2xl font-semibold text-[#111] sm:text-[28px]">Latest News</h2>
        </header>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {articles.map((article) => (
            <article key={article.image} className="card-hover min-w-0">
              <div className="relative aspect-[243/308] overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.alt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 line-clamp-2 min-h-10 text-sm leading-6 text-[#222]">
                {article.title}
              </h3>
              <ul className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                {article.categories.map((category) => (
                  <li key={category} className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wide text-[#d85a1b]">
                    <Link href={`/blog?category=${encodeURIComponent(category.toLowerCase())}`} className="hover:text-[#aa3d0e]">
                      {category}
                    </Link>
                    {category !== article.categories[article.categories.length - 1] && <span aria-hidden="true" className="text-[#d85a1b]">·</span>}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
