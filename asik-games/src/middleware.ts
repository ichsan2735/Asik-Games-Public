import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "./helpers/jwt";

export async function middleware(req: NextRequest) {
    const cookieStore = await cookies()
    const authorization = cookieStore.get("Authorization")

    // const authorization = req.cookies.get("Authorization")
    // console.log(authorization);

    if (req.nextUrl.pathname.startsWith('/api/wishlists')) {
        if (!authorization) return Response.json({ message: "invalid token" }, { status: 401 })

        const [type, token] = authorization.value.split(" ")

        if (type !== "Bearer") return Response.json({ message: "invalid token" }, { status: 401 })

        const payload = await verifyToken<{ _id: string, username: string }>(token)
        if (!payload) return Response.json({ message: "invalid token" }, { status: 401 })

        const requestHeaders = new Headers(req.headers)
        requestHeaders.set("x-user-id", payload._id)

        const response = NextResponse.next({
            request: {
                headers: requestHeaders
            }
        })

        return response
    }

    if (req.nextUrl.pathname.startsWith('/api/products')) {

        if (!authorization) {
            const requestHeaders = new Headers(req.headers)
            requestHeaders.set("x-user-id", "")

            const response = NextResponse.next({
                request: {
                    headers: requestHeaders
                }
            })
            return response
        }

        const [type, token] = authorization.value.split(" ")

        if (type !== "Bearer") return Response.json({ message: "invalid token" }, { status: 401 })

        const payload = await verifyToken<{ _id: string, username: string }>(token)
        if (!payload) return Response.json({ message: "invalid token" }, { status: 401 })

        // const requestHeaders = new Headers(req.headers)
        // requestHeaders.set("x-user-id", payload._id)

        // const response = NextResponse.next({
        //     request: {
        //         headers: requestHeaders
        //     }
        // })

        const response = NextResponse.next()
        response.headers.set("x-user-id", payload._id)

        return response
    }

    if (req.nextUrl.pathname === '/login' || req.nextUrl.pathname === '/register') {
        if (authorization) {
            return NextResponse.redirect(new URL('/', req.url))
        } 
    }

    if (req.nextUrl.pathname === '/wishlists') {
        if (!authorization) {
            return NextResponse.redirect(new URL('/login', req.url))
        }
    }

}

export const config = {
    matcher: ["/api/wishlists", "/api/products", "/api/products/:path*", "/login", "/register", "/wishlists"]
}