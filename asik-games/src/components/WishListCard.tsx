"use client"

import { CustomErrorType, WishlistType } from "@/types"
import { useState } from "react"
import Swal from "sweetalert2"
import RemoveButton from "./RemoveButton"

export default function WishListCard({ product, fetchWishlists }: { product: WishlistType, fetchWishlists: () => Promise<void> }) {
    const [loading, setLoading] = useState(false)

    async function handleRemove() {
        setLoading(true)
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/wishlists`, {
                method: "POST",
                body: JSON.stringify({
                    productId: product.productId
                })
            })

            if (!res.ok) throw await res.json()
            const result = await res.json()

            Swal.fire({
                title: "success",
                icon: "success",
                text: result.message
            })

            fetchWishlists()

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
        <div className="card bg-base-100 p-4 shadow-xl">

            {/* container */}
            <div className="flex">

                {/* image */}
                <figure className="rounded-xl w-1/6">
                    <img
                        src={product.productDetails.thumbnail}
                        alt="Movie" />
                </figure>

                {/* game info right side */}
                <div className="flex flex-col ml-4  gap-2 w-5/6">

                    <h2 className="card-title ">{product.productDetails.name}</h2>

                    <div className="flex-1">
                        <p>{product.productDetails.description}</p>
                    </div>

                    <h2 className="card-title  flex justify-end mr-1 mb-1">{product.productDetails.price == 0 ? "FREE" : product.productDetails.price}</h2>

                    <div className="flex justify-end  -purple-600">

                        <div className="flex w-1/2 gap-4 ">
                            {/* remove button */}
                            <RemoveButton handleRemove={handleRemove} loading={loading}/>

                            {/* buy now button */}
                            <div className="card-actions justify-center w-full">
                                <button className="btn btn-outline btn-info w-full">Buy Now</button>
                            </div>


                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}