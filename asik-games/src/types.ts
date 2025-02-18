export type CustomErrorType = {
    message: string,
    status: number
}

export type NewUserType = {
    name: string,
    username: string,
    email: string,
    password: string
}

export type ProductType = {
    _id: string;
    name: string;
    slug: string;
    description: string;
    excerpt: string;
    price: number;
    tags: string[];
    thumbnail: string;
    images: string;
    isWishlisted: boolean
}

export type WishlistType = {
    _id: string;
    userId: string;
    productId: string;
    createdAt: string;
    updatedAt: string;
    productDetails: ProductType;
}

