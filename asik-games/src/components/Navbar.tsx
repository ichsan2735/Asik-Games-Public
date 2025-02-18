"use client"
import { getUserInfo, handleLogout } from "@/action";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
    const [user, setUser] = useState<{ _id: string, username: string }>({ _id: "", username: "" })

    async function getInfo() {
        const user = await getUserInfo()
        setUser(user)
    }
    useEffect(() => {
        getInfo()
    }, [])

    return (
        <div className="navbar bg-zinc-900 h-12 p-3 fixed z-50 ">

            {/* container */}
            <div className="flex w-full  items-center">
                {/* logo */}
                <div className="w-8">
                    <img src="/logo.svg" alt="" />
                </div>

                {/* left tabs */}
                <div className="flex-1">
                    <ul className="menu menu-horizontal px-1 flex items-center">
                        <li><Link href={"/"} className="font-heading font-bold text-xl">STORE</Link></li>
                        <li>
                            <details className="w-full border">
                                <summary>More</summary>
                                <ul className="bg-base-100 rounded-t-none p-2">
                                    <li><Link href={"/products"}>Products</Link></li>
                                </ul>
                            </details>
                        </li>
                    </ul>
                </div>

                {/* right tabs */}
                <div className="flex">

                    {user._id === "guest" ? (
                        <Link className="btn btn-outline" href={"/login"}>LOGIN</Link>
                    ) : (
                        <>
                            {/* wishlist */}
                            <div className="dropdown dropdown-end">
                                <Link href={"/wishlists"} tabIndex={0} className="btn btn-ghost btn-circle">
                                    <div className="indicator">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-6 w-6"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor">
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        </svg>
                                    </div>
                                </Link>
                            </div>
                            
                            {/* profile */}
                            <div className="dropdown dropdown-end">
                                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                                    <div className="w-10 rounded-full">
                                        <img
                                            alt={user.username}
                                            src={`https://avatar.iran.liara.run/username?username=${user.username}`} />
                                    </div>
                                </div>
                                <ul
                                    tabIndex={0}
                                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                                    <li>
                                        <a className="justify-between">
                                            Profile
                                            <span className="badge">New</span>
                                        </a>
                                    </li>
                                    <li><a>Settings</a></li>
                                    <li><button onClick={handleLogout}>Logout</button></li>
                                </ul>
                            </div>
                        </>
                    )}

                </div>

            </div>


        </div>
    )

}