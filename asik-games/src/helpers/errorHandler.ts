import { CustomErrorType } from "@/types";
import { ZodError } from "zod";

export function errorHandler(error: CustomErrorType) {
    let message = "internal server error"
    let status = 500

    if (error instanceof ZodError) {
        message = error.issues[0].message
        status = 400
    } else if (error.message) {
        message = error.message
        status = error.status
    }

    return Response.json(
        {
            message
        },
        {
            status
        }
    )
}