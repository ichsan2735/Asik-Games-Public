"use client"

import { CustomErrorType } from "@/types"
import { useState } from "react"
import Swal from "sweetalert2"

export default function AddWishlistButton({ productId }: { productId: string }) {
    const [loading, setLoading] = useState(false)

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
                <span className="loading loading-spinner loading-sm"></span>
            ) : (
                <button onClick={addWishlist} className="btn btn-outline w-full">Add Wishlist</button>
            )}
        </>
    )
}