import AddWishlistButton from '@/components/AddWishlistButton'
import { ProductType } from '@/types'
import type { Metadata, ResolvingMetadata } from 'next'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata(
    { params }: Props,
    parent: ResolvingMetadata
): Promise<Metadata> {
    // read route params
    const slug = (await params).slug

    // fetch data
    const product = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products/${slug}`).then((res) => res.json())

    // optionally access and extend (rather than replace) parent metadata
    const previousImages = (await parent).openGraph?.images || []

    return {
        title: product.name,
        openGraph: {
            images: [product.thumbnail, ...previousImages],
        },
    }
}


export default async function Details({ params }: { params: Promise<{ slug: string; }> }) {

    const slug = (await params).slug
    const data = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products/${slug}`, { credentials: 'include' })

    const product: ProductType = await data.json()
    // console.log(product);

    return (
        <div className="flex flex-col min-h-screen w-3/4 justify-start items-center p-0 gap-4 mb-10">

            <div className="font-heading font-bold text-xl mt-4">{product.name.toUpperCase()}</div>

            <div className="flex justify-between items-start w-full p-0">

                {/* game details */}
                <div className="flex flex-col gap-10 w-5/6">

                    {/* image */}
                    <div className="">
                        <img src={product.images} alt="" />
                    </div>

                    {/* description */}
                    <div>{product.description}</div>

                    <div className="flex w-full lg:flex-row justify-center ">

                        {/* genre */}
                        <div className="w-1/2 h-16 flex flex-col gap-1">
                            <div>
                                Genre
                            </div>

                            {/* badge */}
                            <div className="flex gap-2">
                                {product.tags.map(el => <div key={el} className="badge badge-outline">{el}</div>)}
                            </div>
                        </div>

                        {/* separator */}
                        <div className="divider lg:divider-horizontal"></div>

                        {/* ratings */}
                        <div className="w-1/2 h-16 flex-start">
                            <div>
                                Ratings
                            </div>

                            <div className="rating rating-sm">
                                <input type="radio" name="rating-1" className="mask mask-star" />
                                <input type="radio" name="rating-1" className="mask mask-star" defaultChecked />
                                <input type="radio" name="rating-1" className="mask mask-star" />
                                <input type="radio" name="rating-1" className="mask mask-star" />
                                <input type="radio" name="rating-1" className="mask mask-star" />
                            </div>
                        </div>
                    </div>

                </div>

                {/* game wishlist, buy, and more */}
                <div className="flex flex-col items-center w-2/6 ">

                    {/* card */}
                    <div className="h-auto w-5/6 shadow-xl ">

                        {/* image */}
                        <figure className="h-84 rounded-xl overflow-hidden">
                            <img
                                src={product.thumbnail}
                                alt="Shoes"
                                className="w-full h-full object-fill" />
                        </figure>

                        {/* body */}
                        <div className="card-body p-2 h-auto">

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
                                    {/* buy now button */}
                                    <div className="card-actions justify-center w-full">
                                        <button className="btn btn-outline btn-info w-full">Buy Now</button>
                                    </div>

                                    {/* add wishlist button */}
                                    <div className="card-actions justify-center w-full">
                                        <AddWishlistButton productId={product._id} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}