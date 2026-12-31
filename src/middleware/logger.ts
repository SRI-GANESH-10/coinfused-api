import { type NextFunction, type Request, type Response } from 'express';

export const logger = (req: Request, res: Response, next: NextFunction) => {
    const start = performance.now();
    const path = req.originalUrl.split('?')[0];
    const ms = () => (performance.now() - start).toFixed(0);

    res.on('finish', () => {
        console.log(`[${req.id}] - ${req.method} ${path} → ${res.statusCode} (${ms()} ms)`);
    });

    res.on('close', () => {
        if (!res.writableFinished) console.log(`[${req.id}] - ${req.method} ${path} → client aborted (${ms()} ms)`);
    });

    next();
};
