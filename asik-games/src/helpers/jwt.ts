import * as jose from 'jose'

export async function signToken(payload: { _id: string, username: string }) {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET)
    const alg = 'HS256'

    const token = await new jose.SignJWT(payload)
        .setProtectedHeader({ alg })
        .setIssuedAt()
        .sign(secret)

    return token
}

export async function verifyToken<T>(token: string): Promise<T | undefined> {
    try {
        const secret = new TextEncoder().encode(process.env.JWT_SECRET)
        const { payload } = await jose.jwtVerify<T>(token, secret)
        return payload
    } catch (error) {
        console.log(error);
        
        return undefined
    }
}