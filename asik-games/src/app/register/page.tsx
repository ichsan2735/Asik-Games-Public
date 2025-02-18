"use client"

import { CustomErrorType } from "@/types";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react";
import Swal from "sweetalert2";

export default function Register() {
    const [loading, setLoading] = useState(false)
    const [form, setForm] = useState({
        name: "",
        username: "",
        email: "",
        password: ""
    })

    const router = useRouter()

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true)
        try {
            // console.log(form);

            const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/register`, {
                method: "POST",
                body: JSON.stringify(form),
                headers: {
                    "Content-Type": "application/json"
                }
            })

            if (!res.ok) throw await res.json()

            await res.json()
            setLoading(false)
            router.push('/login')

            Swal.fire({
                title: "Success",
                icon: "success",
                text: "created new user"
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

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const { value, name } = e.target
        // console.log(form);

        setForm({
            ...form,
            [name]: value
        })
    }

    return (
        <div className="card bg-neutral text-neutral-content w-96 mt-10 mb-10">

            {/* card body */}
            <div className="card-body items-center text-center gap-5">

                {/* logo */}
                <Link href={"/"} className="w-20 transform hover:scale-110 transition-transform duration-200">
                    <img src="/logo.svg" alt="" />
                </Link>

                {/* title */}
                <h2 className="card-title">Join the party</h2>

                <form onSubmit={handleSubmit} className="w-full flex flex-col gap-2 mb-5">
                    {/* name */}
                    <label className="form-control w-full max-w-xs">
                        <div className="label">
                            <span className="label-text">Name</span>
                        </div>
                        <input name="name" value={form.name} onChange={handleChange} type="text" placeholder="what is your name" className="input input-bordered w-full max-w-xs" />
                    </label>

                    {/* username */}
                    <label className="form-control w-full max-w-xs">
                        <div className="label">
                            <span className="label-text">Username</span>
                        </div>
                        <input name="username" value={form.username} onChange={handleChange} type="text" placeholder="create your username" className="input input-bordered w-full max-w-xs" />
                    </label>

                    {/* email */}
                    <label className="form-control w-full max-w-xs">
                        <div className="label">
                            <span className="label-text">Email address</span>
                        </div>
                        <input name="email" value={form.email} onChange={handleChange} type="text" placeholder="type your email here" className="input input-bordered w-full max-w-xs" />
                    </label>

                    {/* password */}
                    <label className="form-control w-full max-w-xs">
                        <div className="label">
                            <span className="label-text">Password</span>
                        </div>
                        <input name="password" value={form.password} onChange={handleChange} type="password" placeholder="•••••••" className="input input-password-show input-bordered w-full max-w-xs" />
                    </label>

                    {/* register button */}
                    <div className="card-actions justify-center w-full mt-4">
                        {loading ? (
                            <button disabled className="loading loading-spinner"></button>
                        ) : (

                            <button type="submit" className="btn btn-outline btn-info w-full">Create your account</button>
                        )}
                        
                    </div>

                </form>


                {/* create account */}
                <div className="flex justify-center w-full">
                    <Link href={"login"} className="link link-info text-sm text-left">Already registered?</Link>
                </div>

                <p>Be ready to find asik collections</p>
            </div>
        </div>
    )
}