
export const dynamic = "force-dynamic"

import CarouselBanner from "@/components/CarouselBanner";
import CarouselCard from "@/components/CarouselCard";
import Footer from "@/components/Footer";
import { ProductType } from "@/types";
import Link from "next/link";

export default async function Home() {
  const data = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products`, { credentials: 'include' })

  const products: ProductType[] = (await data.json()).slice(0, 5)

  return (
    <div className="flex flex-col min-h-screen justify-start items-center p-4 gap-12">


      <div className="flex flex-col items-center gap-2">
        <div className="font-heading font-bold text-xl">SPECIAL DEALS</div>
        {/* carousel container */}
        <div className="flex justify-center h-[500] ">
          <CarouselBanner />
        </div>

      </div>

      {/* Discover container*/}
      <div className="flex justify-center w-full">

        <div className=" w-2/3">

          <div className="font-heading font-bold text-xl">Discover most asik games:</div>

          {/* discover container */}
          <div className="flex flex-col justify-center w-full">

            <div className="flex w-full justify-end">
              <Link href={"products"} className="flex justify-end font-sans link link-hover">See all games</Link>
            </div>
            <CarouselCard products={products} />
          </div>

        </div>
      </div>

      {/* footer */}
      <div className="w-full">
        <Footer />
      </div>
    </div>
  );
}
