"use client"
import ExtraCategories from "@/components/ExtraCategories";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import QueryCard from "@/components/QueryCard";
import { ProductType } from "@/types";
import { useEffect, useState } from "react";
import InfiniteScroll from 'react-infinite-scroll-component';


export default function Products() {
  const [products, setProducts] = useState<ProductType[]>([])
  const [loading, setLoading] = useState(true)

  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(1)

  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")

  async function fetchProducts() {
    const result = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products?page=${page}&search=${encodeURIComponent(debouncedSearch)}`)
    const products = await result.json()

    if (products.length < 5) setHasMore(false)

    setProducts((prev) => {
      const uniqueFilter = products.filter((product: ProductType) => !prev.some((el) => el._id === product._id))

      return [...prev, ...uniqueFilter]
    })
    setPage((prev) => prev + 1)
    setLoading(false)
  }

  // async function handleSubmit(e: FormEvent<HTMLFormElement>) {
  //   e.preventDefault()
  //   setLoading(true)
  //   setProducts([])
  //   setPage(1)
  //   setHasMore(true)

  //   const result = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products?page=1&search=${encodeURIComponent(search)}`)
  //   const newProducts = await result.json()

  //   if (newProducts.length < 5) setHasMore(false)

  //   setProducts(newProducts)
  //   setPage(2)
  //   setLoading(false)
  // }

  async function handleSearch() {
    setLoading(true)
    setProducts([])
    setPage(1)
    setHasMore(true)

    const result = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products?page=1&search=${encodeURIComponent(debouncedSearch)}`)
    const newProducts = await result.json()

    if (newProducts.length < 5) setHasMore(false)

    setProducts(newProducts)
    setPage(2)
    setLoading(false)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 500)

    return () => clearTimeout(timer)
  }, [search])

  useEffect(() => {
    handleSearch()
  }, [debouncedSearch])

  useEffect(() => {
    fetchProducts()
  }, [])

  return (
    <div className="flex flex-col min-h-screen w-3/4 justify-start items-center p-0 gap-4">

      <div className="font-heading font-bold text-xl mt-4">ALL COLLECTIONS</div>

      {/* query container */}
      <div className="flex justify-center items-start w-full p-4">
        <QueryCard search={search} setSearch={setSearch} />

        <div className="flex flex-wrap gap-4 justify-center ">
          <ExtraCategories img={"https://cdn.fastly.steamstatic.com/store/home/store_home_share.jpg"}/>
          <ExtraCategories img={"https://static1.thegamerimages.com/wordpress/wp-content/uploads/2019/02/Epic-Games-Store-banner-via-gamebrott.com_-e1551311035822.jpg"}/>
          <ExtraCategories img={"https://cdn.mos.cms.futurecdn.net/djRJgM2HJQpcgHN5xjkBfe-650-80.jpg.webp"}/>
          <ExtraCategories img={"https://cdn0-production-images-kly.akamaized.net/vefd54j2JzxN7QpVRRZHD9Jiq2U=/800x450/smart/filters:quality(75):strip_icc():format(webp)/kly-media-production/medias/4510740/original/042497800_1690016761-PS_summer_sale_2023.jpg"}/>
          <ExtraCategories img={"https://pbs.twimg.com/media/GWeiol-WUAAQoc6.jpg:large"}/>
          <ExtraCategories img={"https://pbs.twimg.com/media/Fzo0tXIXsAIEude.jpg:large"}/>
        </div>
      </div>
      <InfiniteScroll dataLength={products.length} next={fetchProducts} hasMore={hasMore} loader={<p className="text-center my-4"> Loading... </p>} endMessage={<p className="text-center text-gray-500 my-4"> No more games to load. </p>} scrollThreshold={0.95}>

        {loading ? (
          <div></div>
        ) : (
          /* cards container */
          < div className="flex flex-wrap justify-center gap-4 w-full ">
            {products.map(el => {
              return <ProductCard key={el._id} product={el} />
            })}
          </div>
        )
        }
      </InfiniteScroll>


      <div className="w-full mt-10">
        <Footer />
      </div>
    </div >

  );
}
