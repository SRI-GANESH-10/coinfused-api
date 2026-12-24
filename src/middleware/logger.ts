import { type NextFunction, type Request, type Response } from 'express';

export const logger = (req: Request, res: Response, next: NextFunction) => {
    const start = performance.now();
    const ms = () => (performance.now() - start).toFixed(0);

    res.on('finish', () => {
        console.log(`${req.method} ${req.originalUrl} → ${res.statusCode} (${ms()} ms)`);
    });

    res.on('close', () => {
        if (!res.writableFinished) console.log(`${req.method} ${req.originalUrl} → client aborted (${ms()} ms)`);
    });

    next();
};
