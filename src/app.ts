import express from 'express';
import {healthRouter} from './routes/health.ts'
import { coinRouter } from './routes/coin.ts';

export const app = express();

app.use('/health' , healthRouter);
app.use('/coins', coinRouter);

