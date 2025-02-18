"use client"
import { Dispatch, SetStateAction } from "react"

export default function QueryCard({ search, setSearch }: { search: string; setSearch: Dispatch<SetStateAction<string>>; }) {

    // async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    //     e.preventDefault()
    //     setLoading(true)

    //     const result = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products?search=${encodeURIComponent(search)}`)
    //     const products = await result.json()

    //     setProducts(products)
    //     setLoading(false)
    // }

    return (
        <div className="card bg-neutral text-neutral-content w-96 p-4">
            <h1 className="mb-3">Find your game</h1>

            <div className="card-body p-0 items-center text-center gap-5">

                <label className="input input-bordered flex items-center gap-2 w-full">
                    {/* <form onSubmit={handleSubmit}> */}
                        <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" className="grow" placeholder="Keywords" />
                    {/* </form> */}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 16 16"
                        fill="currentColor"
                        className="h-4 w-4 opacity-70">
                        <path
                            fillRule="evenodd"
                            d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
                            clipRule="evenodd" />
                    </svg>
                </label>

                {/* categories filter */}
                <div className="collapse bg-base-200 w-full">
                    <input type="checkbox" className="min-h-0" />

                    <div className="collapse-title flex justify-between items-center gap-2 h-8 min-h-0 ">
                        <div className="w-full text-xs  text-left">Categories</div>

                        <div className="">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M6 9l6 6 6-6" />
                            </svg>
                        </div>

                    </div>

                    <div className="collapse-content">
                        <div className="form-control">
                            <label className="label cursor-pointer">
                                <span className="label-text">Action</span>
                                <input type="checkbox" className="checkbox checkbox-sm" />
                            </label>
                            <label className="label cursor-pointer">
                                <span className="label-text">Adventure</span>
                                <input type="checkbox" className="checkbox checkbox-sm" />
                            </label>
                            <label className="label cursor-pointer">
                                <span className="label-text">RPG</span>
                                <input type="checkbox" className="checkbox checkbox-sm" />
                            </label>
                        </div>
                    </div>

                </div>

                {/* sorting */}
                <div className="collapse bg-base-200 w-full">
                    <input type="checkbox" className="min-h-0" />

                    <div className="collapse-title flex justify-between items-center gap-2 h-8 min-h-0 ">
                        <div className="w-full text-xs  text-left">Sort by</div>

                        <div className="">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M6 9l6 6 6-6" />
                            </svg>
                        </div>

                    </div>

                    <div className="collapse-content">
                        <div className="form-control">
                            <label className="label cursor-pointer">
                                <span className="label-text">Name - Asc</span>
                                <input type="radio" name="sort" value={"1"} className="radio" />
                            </label>
                            <label className="label cursor-pointer">
                                <span className="label-text">Name - Desc</span>
                                <input type="radio" name="sort" value={"2"} className="radio" />
                            </label>
                            <label className="label cursor-pointer">
                                <span className="label-text">Price - Asc</span>
                                <input type="radio" name="sort" value={"3"} className="radio" />
                            </label>
                            <label className="label cursor-pointer">
                                <span className="label-text">Price - Desc</span>
                                <input type="radio" name="sort" value={"3"} className="radio" />
                            </label>
                        </div>
                    </div>

                </div>


            </div>
        </div >
    )
}