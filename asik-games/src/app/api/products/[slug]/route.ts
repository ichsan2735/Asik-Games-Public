import ProductModel from "@/db/models/ProductModel";
import { errorHandler } from "@/helpers/errorHandler";
import { CustomErrorType } from "@/types";

// add swagge comments
/**
 * @swagger
 * /api/products/{slug}:
 *   get:
 *     summary: Get a product by slug
 *     description: Get a product by its slug
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         description: The slug of the product
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Successful request
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Product not found
 */

export async function GET(req: Request, { params }: { params: Promise<{ slug: string; }> }) {
    try {
        const slug = (await params).slug
        const userId = req.headers.get("x-user-id") || ""
        // console.log(userId, "IN SLUGGGG");

        const product = await ProductModel.getBySlug(slug, userId)
        // console.log(product);

        return Response.json(product)

    } catch (error) {
        return errorHandler(error as CustomErrorType)
    }
}