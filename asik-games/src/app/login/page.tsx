"use client"
import { CustomErrorType } from "@/types";
import Link from "next/link";
import { ChangeEvent, FormEvent, useState } from "react";
import Swal from "sweetalert2";

export default function Login() {
    const [loading, setLoading] = useState(false)
    const [form, setForm] = useState({
        email: "",
        password: ""
    })

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const { value, name } = e.target

        setForm({
            ...form,
            [name]: value
        })
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true)
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/login`, {
                method: "POST",
                body: JSON.stringify(form),
                headers: {
                    "Content-Type": "application/json"
                }
            })

            if (!res.ok) throw await res.json()

            await res.json()
            setLoading(false)

            window.location.href = "/"

            Swal.fire({
                title: "Success",
                icon: "success",
                text: "welcome back"
            })
        } catch (error) {
            setLoading(false)
            Swal.fire({
                title: "Error",
                icon: "error",
                text: (error as CustomErrorType).message
            })
        }
    }

    return (
        <div className="card bg-neutral text-neutral-content w-96">


            <div className="card-body items-center text-center gap-5">

                {/* logo */}
                <Link href={"/"} className="w-20 transform hover:scale-110 transition-transform duration-200">
                    <img src="/logo.svg" alt="" />
                </Link>

                {/* title */}
                <h2 className="card-title">Sign In</h2>

                <form onSubmit={handleSubmit} className="w-full flex flex-col gap-2 mb-5">
                    {/* email */}
                    <label className="form-control w-full max-w-xs">
                        <div className="label">
                            <span className="label-text">Email address</span>
                        </div>
                        <input name="email" value={form.email} onChange={handleChange} type="text" placeholder="your email" className="input input-bordered w-full max-w-xs" />
                    </label>

                    {/* password */}
                    <label className="form-control w-full max-w-xs">
                        <div className="label">
                            <span className="label-text">Password</span>
                        </div>
                        <input name="password" value={form.password} onChange={handleChange} type="password" placeholder="•••••••" className="input input-password-show input-bordered w-full max-w-xs" />

                        {/* forgot */}
                        <div className="flex justify-start w-full mt-2">
                            <a className="link link-info text-xs text-left">Forgot Password</a>
                        </div>
                    </label>

                    {/* sign in button */}
                    <div className="card-actions justify-center w-full mt-4">
                        {loading ? (
                            <button disabled className="loading loading-spinner"></button>
                        ) : (

                            <button className="btn btn-outline btn-info w-full">Sign in</button>
                        )}
                    </div>
                </form>



                {/* create account */}
                <div className="flex justify-center w-full">
                    <Link href={"register"} className="link link-info text-sm text-left">Create New Account</Link>
                </div>

                <p>We share most asik games ever</p>
            </div>
        </div>
    )
}