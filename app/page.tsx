import Hero from "@/components/Hero";
import Hero_Two from "@/components/Hero_Two";
import Flash_Sale from "@/components/Flash_Sale";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Hero_Two />
      <Flash_Sale />
    </main>
  );
}
