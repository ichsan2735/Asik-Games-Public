"use client"

import { CustomErrorType } from "@/types"
import { useState } from "react"
import Swal from "sweetalert2"

export default function WishListButton({ productId, isWishlisted }: { productId: string, isWishlisted: boolean }) {
    const [loading, setLoading] = useState(false)
    const [wishlistState, setWishlistState] = useState(isWishlisted)
    
    async function addWishlist() {
        setLoading(true)
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/wishlists`, {
                method: "POST",
                body: JSON.stringify({
                    productId
                })
            })

            if (!res.ok) throw await res.json()
            const result = await res.json()
            // console.log(result);
            
            setWishlistState(!wishlistState)
            
            Swal.fire({
                title: "success",
                icon: "success",
                text: result.message
            })

        } catch (error) {            
            Swal.fire({
                title: "error",
                icon: "error",
                text: (error as CustomErrorType).message
            })

        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            {loading ? (
                <span className="loading loading-spinner loading-sm absolute z-10 bottom-3 right-3 p-2"></span>
            ) : (
                <button onClick={addWishlist} className="absolute z-10 bottom-1 right-1 p-2 rounded-full hover:bg-white/20 transition-colors group">

                    <span className="absolute invisible group-hover:visible bg-black/75 text-white text-xs py-1 px-2 rounded -top-8 right-0 whitespace-nowrap transition-all">
                    {wishlistState ? "Remove" : "+Add to wishlist"}
                    </span>

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill={wishlistState ? "white" : "none"}
                        viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </button>
            )}
        </>
    )
}