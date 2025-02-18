import UserModel from "@/db/models/UserModel";
import { comparePassword } from "@/helpers/bcrypt";
import { errorHandler } from "@/helpers/errorHandler";
import { signToken } from "@/helpers/jwt";
import { CustomErrorType } from "@/types";
import { cookies } from "next/headers";


/**
 * @swagger
 * /api/login:
 *   post:
 *     summary: Login a user
 *     description: Authenticate a user and return a JWT token.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Successful login
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 access_token:
 *                   type: string
 *       401:
 *         description: Invalid email/password
 */

export async function POST(req: Request) {
    try {
        const body: { email: string, password: string } = await req.json()

        const foundUser = await UserModel.findByEmail(body.email)
        if (!foundUser) throw { message: "invalid email/password", status: 401 }

        const checkPassword = comparePassword(body.password, foundUser.password)
        if (!checkPassword) throw { message: "invalid email/password", status: 401 }

        const token = await signToken({ _id: foundUser._id.toJSON(), username: foundUser.username })

        const cookieStore = await cookies()
        cookieStore.set("Authorization", `Bearer ${token}`)

        return Response.json({
            message: "ok",
            access_token: token
        })

    } catch (error) {
        return errorHandler(error as CustomErrorType)
    }
}