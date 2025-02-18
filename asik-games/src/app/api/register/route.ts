import UserModel from "@/db/models/UserModel";
import { errorHandler } from "@/helpers/errorHandler";
import { CustomErrorType } from "@/types";


// add swagger comments
/**
 * @swagger
 * /api/register:
 *   post:
 *     summary: Register a user
 *     description: Register a user and return the user object.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: Successful registration
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: Invalid data
 */
export async function POST(req:Request) {
    try {
        const body = await req.json()
        // console.log(body, "DI CONTROLLER");
        
        const newUser = await UserModel.register(body)
        
        return Response.json({
            status: 201,
            message: newUser
        })

    } catch (error) {
        return errorHandler(error as CustomErrorType)
    }
}