import type { NextFunction, Request, Response } from 'express';

// this utility will be used to omit try catch block for async code
type AsyncHandlerParamsFunction = (
	req: Request,
	res: Response,
	next: NextFunction,
) => void;

export function asyncErrorHandler(fn: AsyncHandlerParamsFunction) {
	return (req: Request, res: Response, next: NextFunction) => {
		Promise.resolve(fn(req, res, next)).catch(next);
	};
}
