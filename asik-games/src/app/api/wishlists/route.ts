import UserModel from "@/db/models/UserModel"
import WishlistModel from "@/db/models/WishlistModel"
import { errorHandler } from "@/helpers/errorHandler"
import { CustomErrorType } from "@/types"

// add swagger comments
/**
/**
 * @swagger
 * /api/wishlists:
 *   get:
 *     summary: Get all wishlists for the logged-in user
 *     tags: [Wishlists]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of wishlists
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Wishlist'
 */

export async function POST(req: Request) {
    try {
        const userId = req.headers.get("x-user-id")
        if (!userId) throw { message: "invalid token", status: 401 }

        const foundUser = await UserModel.findById(userId)
        if (!foundUser) throw { message: "user not found", status: 404 }

        const body = await req.json()
        const productId = body.productId
        if (!productId) throw { message: "product id is required", status: 400 }

        const result = await WishlistModel.toggleWishlist({ userId, productId })

        return Response.json({ message: result }, { status: 201 })

    } catch (error) {
        return errorHandler(error as CustomErrorType)
    }
}

export async function GET(req: Request) {
    try {
        const userId = req.headers.get("x-user-id")
        if (!userId) throw { message: "invalid token", status: 401 }

        const foundUser = await UserModel.findById(userId)
        if (!foundUser) throw { message: "user not found", status: 404 }

        const products = await WishlistModel.getAll(userId)

        return Response.json(products)

    } catch (error) {
        return errorHandler(error as CustomErrorType)
    }
}

// tambahan aja
export async function DELETE(req: Request) {
    try {
        const userId = req.headers.get("x-user-id")
        if (!userId) throw { message: "invalid token", status: 401 }

        const foundUser = await UserModel.findById(userId)
        if (!foundUser) throw { message: "user not found", status: 404 }

        const body = await req.json()
        const productId = body.productId
        if (!productId) throw { message: "product id is required", status: 400 }

        const result = await WishlistModel.removeWishlist({ userId, productId })

        return Response.json({ message: result }, { status: 200 })

    } catch (error) {
        return errorHandler(error as CustomErrorType)
    }
}