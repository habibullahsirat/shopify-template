"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const products = [
  {
    image: "/flash-sale/sunglasses.jpg",
    alt: "Tortoiseshell sunglasses",
    discount: "-32%",
    name: "Nulla nibh quam commodo ac arcu a",
    price: "$230.00",
    oldPrice: "$299.00",
    sold: 7,
    rating: 4.5,
    colors: ["#4d7fbd", "#ef7b22", "#f2be25", "#d93732"],
    progress: "7%",
  },
  {
    image: "/flash-sale/boots.jpg",
    alt: "Cream ankle boots",
    discount: "-23%",
    name: "Lorem ipsum is a placeholder text",
    price: "$149.00",
    oldPrice: "$194.00",
    sold: 8,
    rating: 4,
    colors: ["#d93632", "#e8e8e8", "#42b8bd"],
    progress: "8%",
  },
  {
    image: "/flash-sale/cap.jpg",
    alt: "Mustard yellow baseball cap",
    discount: "-22%",
    name: "Cillum dolore eu fugiat nulla pariatur",
    price: "$158.00",
    oldPrice: "$205.00",
    sold: 9,
    rating: 4,
    colors: ["#e8e8e8", "#86572e", "#f2be25"],
    progress: "9%",
  },
  {
    image: "/flash-sale/backpack.jpg",
    alt: "Brown roll-top backpack",
    discount: "-23%",
    name: "Nisi ut aliquip ex ea commodo conse…",
    price: "$204.00",
    oldPrice: "$265.00",
    sold: 10,
    rating: 3,
    colors: ["#4d7fbd", "#f2be25", "#d93732"],
    progress: "10%",
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center justify-center text-[17px] leading-none tracking-[-1px] text-[#f4b400]"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} aria-hidden="true">
          {index < Math.floor(rating) ? "★" : index < rating ? "◐" : "☆"}
        </span>
      ))}
    </div>
  );
}

export default function Flash_Sale() {
  const [secondsLeft, setSecondsLeft] = useState(
    16 * 24 * 60 * 60 + 1 * 60 * 60 + 51 * 60 + 8,
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((current) => Math.max(0, current - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  return (
    <section
      aria-labelledby="flash-sale-title"
      className="bg-white px-4 py-8 sm:py-10"
    >
      <div className="relative mx-auto max-w-[1054px] lg:max-w-[1200px] rounded-xl border-2 border-[#d85a1b] px-4 pb-7 pt-[78px] sm:px-6">
        <div className="absolute -top-[28px] left-5 bg-white px-3 sm:left-6 sm:px-4">
          <h2
            id="flash-sale-title"
            className="whitespace-nowrap text-[14px] font-bold uppercase leading-8 tracking-tight text-[#171717] sm:text-[28px]"
          >
            Top <span className="text-[#d85a1b]">Flash</span>{" "}
            <span aria-hidden="true" className="text-[#ffc400]">
              ⚡
            </span>{" "}
            <span className="text-[#d85a1b]">Deals</span> of the day
          </h2>
        </div>

        <div className="mb-7 flex flex-wrap items-center gap-x-2 gap-y-2 sm:mb-8 sm:gap-2.5">
          <p className="text-sm font-semibold text-[#343434] sm:text-base">
            Hurry Up! Offer End In:
          </p>
          <div className="flex items-center gap-3 rounded-full bg-[#d95013] px-4 py-2 text-white sm:gap-5">
            {[
              [String(days).padStart(2, "0"), "DAYS"],
              [String(hours).padStart(2, "0"), "HOURS"],
              [String(minutes).padStart(2, "0"), "MINS"],
              [String(seconds).padStart(2, "0"), "SECS"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="flex items-baseline gap-1 whitespace-nowrap"
              >
                <span className="text-sm font-bold sm:text-base">{value}</span>
                <span className="text-[9px] sm:text-[10px]">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {products.map((product) => (
            <article key={product.image} className="card-hover min-w-0">
              <div className="relative">
                <span className="absolute left-1/2 top-0 z-10 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full bg-[#f15b1a] text-xs font-semibold text-white">
                  {product.discount}
                </span>
                <div className="relative aspect-[1.52/1] w-full">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="mt-2">
                <Stars rating={product.rating} />
                <h3 className="mt-2 truncate text-center text-xs text-[#222]">
                  {product.name}
                </h3>
                <div className="mt-1.5 flex items-center justify-center gap-2 text-sm">
                  <span className="font-semibold text-[#d85a1b]">
                    {product.price}
                  </span>
                  <del className="text-xs text-[#777]">{product.oldPrice}</del>
                </div>
                <div
                  className="mt-2 flex h-3 items-center justify-center gap-2"
                  aria-label="Available colors"
                >
                  {product.colors.map((color, index) => (
                    <span
                      key={`${color}-${index}`}
                      className="h-2.5 w-2.5 rounded-full border border-black/5"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e7e7e7]">
                  <div
                    className="h-full rounded-full bg-[#69aa32]"
                    style={{ width: product.progress }}
                  />
                </div>
                <p className="mt-2 text-xs text-[#555]">Sold: {product.sold}</p>
              </div>
            </article>
          ))}
        </div>

        <div
          className="mt-6 flex items-center justify-center gap-1.5"
          aria-label="Slide 1 of 4"
        >
          <span className="grid h-[17px] w-[17px] place-items-center rounded-full border border-[#e95a1c]">
            <span className="h-2 w-2 rounded-full bg-[#e95a1c]" />
          </span>
          <span className="h-2 w-2 rounded-full bg-[#c9c9c9]" />
          <span className="h-2 w-2 rounded-full bg-[#c9c9c9]" />
          <span className="h-2 w-2 rounded-full bg-[#c9c9c9]" />
        </div>
      </div>
    </section>
  );
}
