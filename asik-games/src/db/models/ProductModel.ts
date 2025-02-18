import { ObjectId } from "mongodb"
import { database } from "../config/mongodb"

class ProductModel {
    static collection() {
        return database.collection("Products")
    }

    static async getAll(userId: string, search: string, page: string) {
        const limit = 5
        const offset = limit * (Number(page) - 1)

        if (!userId) {
            const agg = [
                {
                    '$match': {
                        'name': {
                            '$regex': `${search}`,
                            '$options': 'i'
                        }
                    }
                }, {
                    '$sort': {
                        'name': 1
                    }
                }
            ]
            const products = await this.collection().aggregate(agg).skip(offset).limit(limit).toArray()
            return products
        }

        const agg = [
            {
                '$match': {
                    'name': {
                        '$regex': `${search}`,
                        '$options': 'i'
                    }
                }
            },
            {
                '$lookup': {
                    'from': 'Wishlists',
                    'localField': '_id',
                    'foreignField': 'productId',
                    'as': 'wishlisters'
                }
            }, {
                '$addFields': {
                    'isWishlisted': {
                        '$in': [new ObjectId(userId), '$wishlisters.userId']
                    }
                }
            }, {
                '$project': {
                    'wishlisters': 0
                }
            }, {
                '$sort': {
                    'name': 1
                }
            }
        ]
        const products = await this.collection().aggregate(agg).skip(offset).limit(limit).toArray()
        // console.log(products);

        return products
    }

    static async getBySlug(slug: string, userId: string) {
        if (!userId) {
            const product = await this.collection().findOne({ slug })
            return product
        }

        const agg = [
            {
                '$match': {
                    'slug': `${slug}`
                }
            }, {
                '$lookup': {
                    'from': 'Wishlists',
                    'localField': '_id',
                    'foreignField': 'productId',
                    'as': 'wishlisters'
                }
            }, {
                '$addFields': {
                    'isWishlisted': {
                        '$in': [new ObjectId(userId), '$wishlisters.userId']
                    }
                }
            }
        ]

        const product = await this.collection().aggregate(agg).toArray()

        if (!product) throw { message: "product not found", status: 404 }

        return product[0]
    }
}

export default ProductModel