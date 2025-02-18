import { ObjectId } from "mongodb"
import { database } from "../config/mongodb"

class WishlistModel {
    static collection() {
        return database.collection("Wishlists")
    }

    static async toggleWishlist({ userId, productId }: { userId: string, productId: string }) {
        const newWishlist = { userId: new ObjectId(userId), productId: new ObjectId(productId) }
        const foundWishlist = await this.collection().findOne(newWishlist)
        // console.log(foundWishlist);

        let message = ""

        if (!foundWishlist) {
            await this.collection().insertOne({
                ...newWishlist,
                createdAt: new Date(),
                updatedAt: new Date()
            })

            message = "added to wishlists"
        } else {
            await this.collection().deleteOne(newWishlist)

            message = "removed from wishlists"
        }

        return message
    }

    static async getAll(userId: string) {
        const agg = [
            {
                '$match': {
                    'userId': new ObjectId(userId)
                }
            }, {
                '$lookup': {
                    'from': 'Products',
                    'localField': 'productId',
                    'foreignField': '_id',
                    'as': 'productDetails'
                }
            }, {
                '$unwind': {
                    'path': '$productDetails',
                    'preserveNullAndEmptyArrays': true
                }
            }
        ]


        const products = await this.collection().aggregate(agg).toArray()

        return products

    }

    static async removeWishlist({ userId, productId }: { userId: string, productId: string }) {
        const newWishlist = { userId: new ObjectId(userId), productId: new ObjectId(productId) }
        const foundWishlist = await this.collection().findOne(newWishlist)
        // console.log(foundWishlist);

        let message = ""

        if (!foundWishlist) {
            message = "wishlist not found"
        } else {
            await this.collection().deleteOne(newWishlist)

            message = "removed from wishlists"
        }

        return message
    }
}

export default WishlistModel