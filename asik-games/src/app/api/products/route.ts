import ProductModel from "@/db/models/ProductModel";
import { NextRequest } from "next/server";

// add swagger comments
/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Get all products
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: List of products
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 *   post:
 *     summary: Create a new product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *               - price
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               imageUrl:
 *                 type: string
 *               category:
 *                 type: string
 *     responses:
 *       201:
 *         description: Product created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 */

export async function GET(req: NextRequest) {
    const userId = req.headers.get("x-user-id") || ""
    // console.log(userId, "IN PRODUCTS <<<<<<<<<<<<<<<<<<<<<<<<<<<");

    const searchParams = req.nextUrl.searchParams
    const search = searchParams.get("search") || ""
    const page = searchParams.get("page") || "1"

    const products = await ProductModel.getAll(userId, search, page)


    return Response.json(products)
}