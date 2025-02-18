import { NewUserType } from "@/types";
import { database } from "../config/mongodb";
import { hashPassword } from "@/helpers/bcrypt";
import { z } from "zod";
import { ObjectId } from "mongodb";

const UserSchema = z.object({
    username: z.string().min(1, { message: "username is required" }),
    email: z.string().min(1, { message: "email is required" }).email({ message: "invalid email format" }),
    password: z.string({ message: "password is required" }).min(5, { message: "password minimum character is 5" })
});

class UserModel {
    static collection() {
        return database.collection("Users")
    }

    static async register(newUser: NewUserType) {
        UserSchema.parse(newUser)

        const foundUsername = await this.collection().findOne({ username: newUser.username })
        if (foundUsername) throw { message: "username already exist", status: 400 }

        const foundEmail = await this.collection().findOne({ email: newUser.email })
        if (foundEmail) throw { message: "email already exist", status: 400 }

        newUser.password = hashPassword(newUser.password)

        await this.collection().insertOne(newUser)

        return `${newUser.name} has been created`
    }

    static async findByEmail(email: string) {
        const foundUser = await this.collection().findOne({ email })

        return foundUser
    }

    static async findById(userId: string) {
        const foundUser = await this.collection().findOne({ _id: new ObjectId(userId) })

        return foundUser
    }
}

export default UserModel