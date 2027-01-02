import type {Request , Response , NextFunction } from 'express'
type Check = (value: unknown) => string | null;
type Schema = Record<string, Check>;

export const validate = (schema:Schema) => {

    return (req:Request, res:Response, next:NextFunction) => {
        const body = req.body ?? {};
        const errors: string[] = [];
        const clean: Record<string, unknown> = {};

        for( const [field , check] of Object.entries(schema)){
            const err = check(body[field]);
            if(err) errors.push(`${field} ${err}`);
            else clean[field] = body[field];
        }
        if (errors.length) return res.status(400).json({ message: 'Invalid data', errors });

        req.body = clean;
        next();
    }
};


export const positiveInt: Check = (value) =>
    typeof value === 'number' && Number.isInteger(value) && value > 0 ? null : 'must be a positive whole number';

export const positiveNumber: Check = (value) =>
    typeof value === 'number' && Number.isFinite(value) && value > 0 ? null : 'must be a number above 0';

export const oneOf = (...allowed: string[]): Check => (value) =>
    typeof value === 'string' && allowed.includes(value) ? null : `must be one of: ${allowed.join(', ')}`;

export const optionalString: Check = (value) =>
    value === undefined || value === null || typeof value === 'string' ? null : 'must be text';
