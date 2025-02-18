import { ProductType } from "@/types";
import WishListButton from "./WishListsButton";
import Link from "next/link";

export default function ProductCard({ product }: { product: ProductType }) {    
    return (
        <div className="card bg-base-100 h-84 w-52 shadow-xl">

            <figure className="h-64 relative">
                <Link href={`/products/${product.slug}`}>
                    <div className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-100 transition-opacity duration-200 z-10"></div>
                    <img
                        src={product.thumbnail}
                        alt={product.slug}
                        className="w-full h-full object-cover" />

                </Link>
                {/* add to wishlists */}
                <WishListButton productId={product._id} isWishlisted={product.isWishlisted} />
            </figure >

            <div className="card-body p-2 h-24">

                <div className="flex flex-col w-full h-full ">

                    {/* name */}
                    <h2 className="font-heading font-bold card-title text-sm">
                        {product.name}
                    </h2>

                    {/* price */}
                    <h2 className="text-sm">
                        {product.price == 0 ? "FREE" : product.price}
                    </h2>

                    <div className="card-actions justify-end mt-4">
                        {product.tags.map((el, idx) => {
                            return <div className="badge badge-outline" key={idx}>{el}</div>
                        })}
                    </div>
                </div>
                {/* <div className="badge badge-secondary">NEW</div> */}
                {/* <p>If a dog chews shoes whose shoes does he choose?</p>*/}
            </div>
        </div >
    )
}