import express, { type Request, type Response, type NextFunction } from 'express';
import { validate, positiveInt, positiveNumber } from '../middleware/validate.ts';

export const coinRouter = express.Router();

const coins = [
    { id: 1, name: 'BTC' },
    { id: 2, name: 'ETH' },
];

const checkId = (req: Request, res: Response, next: NextFunction) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'bad id' });
    const coin = coins.find(c => c.id === id);
    if (!coin) throw Object.assign(new Error('Coin not found'), { status: 404 });
    res.locals.coin = coin;
    next();
};

const getCoin = (req: Request, res: Response) => {
    res.json(res.locals.coin);
};

const methodNotAllowed = (req: Request, res: Response) => {
    res.set('Allow', 'GET').status(405).json({ error: 'method not allowed' });
};

const echoMethod = (req:Request , res:Response) =>{
    res.json({received:req.body})
}

coinRouter.post('/echo', validate({ coinId: positiveInt, price: positiveNumber }), echoMethod)


coinRouter.route('/:id') 
    .all(checkId)
    .get(getCoin)
    .all(methodNotAllowed);
