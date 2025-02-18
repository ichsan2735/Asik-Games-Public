import { ProductType } from "@/types";
import ProductCard from "./ProductCard";

export default function CarouselCard({ products }: { products: ProductType[] }) {
    return (
        <div className="flex overflow-x-auto gap-6 bg-zinc-950 rounded-box max-w-5xl p-4">

            <div className="carousel-item gap-4">
                {products.map(el => <ProductCard key={el._id} product={el}/>)}
            </div>


        </div>
    )
}