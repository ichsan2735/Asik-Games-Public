"use client"
import WishListCard from "@/components/WishListCard";
import { WishlistType } from "@/types";
import { useEffect, useState } from "react";

export default function Wishlists() {
  const [products, setProducts] = useState<WishlistType[]>([])

  async function fetchWishlists() {
    const result = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/wishlists`)
    const products = await result.json()

    setProducts(products)
  }


  useEffect(() => {
    fetchWishlists()
  }, [])

  return (
    <div className="flex flex-col min-h-screen w-screen justify-start items-center p-0 gap-4 mb-10">
      <div className="font-heading font-bold text-xl mt-4">WISHLISTS</div>

      <div className="flex flex-col items-center gap-4 w-full">
        {products.length === 0 ? (
          <div>Wishlists are empty</div>
        ) : (
          products.map(el => <div key={el._id} className="w-3/4"><WishListCard key={el._id} product={el} fetchWishlists={fetchWishlists} /></div>)
        )}

      </div>
    </div>
  );
}
