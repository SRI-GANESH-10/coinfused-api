import express from 'express';
import {healthRouter} from './routes/health.ts'
import { coinRouter } from './routes/coin.ts';
import { logger } from './middleware/logger.ts';

export const app = express();

app.use(logger)
app.use('/health' , healthRouter);
app.use('/coins', coinRouter);

