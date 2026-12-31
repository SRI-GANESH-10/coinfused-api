import express, { type Request, type Response, type NextFunction } from 'express';
import path from 'node:path';
import {healthRouter} from './routes/health.ts'
import { coinRouter } from './routes/coin.ts';
import { logger } from './middleware/logger.ts';
import { requestId } from './middleware/requestid.ts';
import { auth } from './middleware/auth.ts';

export const app = express();

app.use(requestId);
app.use(logger)
app.use(express.json({limit:'10kb'}))
app.use('/health' , healthRouter);
app.use('/coins', coinRouter);
app.use('/uploads', express.static(path.join(import.meta.dirname, '../uploads')));
app.use(auth)
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    if (err.type === 'entity.too.large') return res.status(413).json({ message: 'Request body too large' });
    if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON' });
    console.error(`[${req.id}]`, err);
    return res.status(500).json({ message: 'Internal Server Error', requestId: req.id });
});
