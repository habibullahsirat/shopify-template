import Hero from "@/components/Hero";
import Hero_Two from "@/components/Hero_Two";
import Flash_Sale from "@/components/Flash_Sale";
import New_Products from "@/components/New_Products";
import Summer_Sale from "@/components/Summer_Sale";
import Featured_Products from "@/components/Featured_Products";
import New_Arrivals from "@/components/New_Arrivals";
import Top_Trending from "@/components/Top_Trending";
import Winter_Sale from "@/components/Winter_Sale";
import Women_Shop from "@/components/Women_Shop";
import Spring_Sale from "@/components/Spring_Sale";
import ShoeShop from "@/components/Shoe_Shop";
import Two_Sided from "@/components/Two_Sided";
import Top_Brands from "@/components/Top_Brands";
import Latest_News from "@/components/Latest_News";
import Instagram_Strip from "@/components/Instagram_Strip";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Hero_Two />
      <Flash_Sale />
      <New_Products />
      <Summer_Sale />
      <Featured_Products />
      <New_Arrivals />
      <Top_Trending />
      <Winter_Sale />
      <Women_Shop />
      <Spring_Sale />
      <ShoeShop />
      <Two_Sided />
      <Top_Brands />
      <Latest_News />
      <Instagram_Strip />
    </main>
  );
}
