"use server"

import { cookies } from "next/headers"
import { verifyToken } from "./helpers/jwt"
import { redirect } from "next/navigation"

export async function getUserInfo() {
    const cookieStore = await cookies()
    const authorization = cookieStore.get("Authorization")
    if (!authorization) return { _id: "guest", username: "guest" }

    const [type, token] = authorization.value.split(" ")
    if (type !== "Bearer") return { _id: "guest", username: "guest" }

    const payload = await verifyToken<{ _id: string, username: string }>(token)
    if (!payload) return { _id: "guest", username: "guest" }

    return payload
}

export async function handleLogout() {
    const cookieStore = await cookies()
    cookieStore.delete("Authorization")
    redirect("/login")
}