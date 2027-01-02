import express from 'express';

export const transactionRouter = express.Router();

// amount is in paise: ₹250 = 25000. userId matches the users in middleware/auth.ts
const transactions = [
    { id: 1, userId: 1, coinId: 1, type: 'buy', amount: 25000 },
    { id: 2, userId: 1, coinId: 2, type: 'sell', amount: 120050 },
    { id: 3, userId: 2, coinId: 1, type: 'buy', amount: 500000 },
    { id: 4, userId: 2, coinId: 2, type: 'buy', amount: 9900 },
];

transactionRouter.get('/', (req, res) => {

    const type = req.query.type;
    const limit = Number(req.query.limit ?? 20)

    if(typeof type !== 'string' && type){
        return res.status(400).json({message:"Type should be string"})
    }

    if(type!==undefined && type !== 'buy' && type !== 'sell'){
        return res.status(400).json({message:"Type should be either sell or buy or nothing"})
    }

    if(!Number.isInteger(limit) || limit<=0 || limit > 100){
        return res.status(400).json({message:"limit should be between 1 and 100"})
    }

    let result = transactions.filter(t => t.userId === req.user?.id);
    if (type) result = result.filter(t => t.type === type);
    result = result.slice(0 , limit);
    res.json(result)
});

transactionRouter.get('/:id', (req, res) => {

    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ message : 'bad id' });

    const transaction = transactions.find(t => t.id === id && t.userId === req.user?.id);
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });

    res.json(transaction);
});
