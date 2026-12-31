import type { Request , Response , NextFunction } from "express";

const tokens = new Map([
  ['token-sri', { id: 1, role: 'user' }],
  ['token-ravi', { id: 2, role: 'user' }],
  ['token-admin', { id: 3, role: 'admin' }],
]);

declare global{
    namespace Express{
        interface Request{
            user?: { id: number; role: string }
        }
    }
}

export const auth = ( req:Request , res: Response , next: NextFunction) =>{
    
    const [schema , token] = (req.headers.authorization ?? '').split(' ');

    let user = schema === 'Bearer' && token ? tokens.get(token) : undefined

    if (!user) return res.status(401).json({ message: 'Please log in' });

    req.user = user;

    next();
}