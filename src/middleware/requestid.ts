import type { Request, Response , NextFunction } from "express"
import { randomUUID } from "node:crypto"

declare global {
    namespace Express {
        interface Request {
            id: string
        }
    }
}

export const requestId = (req:Request , res:Response , next:NextFunction)=>{
    const reqId = randomUUID();
    req.id = reqId;
    res.set('X-Request-Id' , req.id)
    next();
}   