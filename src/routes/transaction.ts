import express from 'express';
import { validate, positiveInt, oneOf, optionalString } from '../middleware/validate.ts';

export const transactionRouter = express.Router();

// amount is in paise: ₹250 = 25000. userId matches the users in middleware/auth.ts
const transactions = [
    { id: 1, userId: 1, type: 'expense', category: 'food', amount: 25000, note: null },
    { id: 2, userId: 1, type: 'income', category: 'salary', amount: 120050, note: null },
    { id: 3, userId: 2, type: 'expense', category: 'rent', amount: 500000, note: null },
    { id: 4, userId: 2, type: 'expense', category: 'food', amount: 9900, note: null },
];

const newTransaction = validate({
    type: oneOf('expense', 'income'),
    category: oneOf('food', 'rent', 'transport', 'salary', 'other'),
    amount: positiveInt,
    note: optionalString,
});

transactionRouter.get('/', (req, res) => {

    const type = req.query.type;
    const limit = Number(req.query.limit ?? 20)

    if(typeof type !== 'string' && type){
        return res.status(400).json({message:"Type should be string"})
    }

    if(type!==undefined && type !== 'expense' && type !== 'income'){
        return res.status(400).json({message:"Type should be either expense or income or nothing"})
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

transactionRouter.post('/', newTransaction, (req, res) => {
    const { type, category, amount, note } = req.body;
    const transaction = { id: transactions.length + 1, userId: req.user!.id, type, category, amount, note: note ?? null };
    transactions.push(transaction);
    res.status(201).json(transaction);
});
