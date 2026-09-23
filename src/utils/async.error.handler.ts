import type { NextFunction, Request, Response } from 'express';

// this utility will be used to omit try catch block for async code
type AsyncHandlerCallbackFunction = (
	req: Request,
	res: Response,
	next: NextFunction,
) => Promise<void | Response>;

export function asyncErrorHandler(fn: AsyncHandlerCallbackFunction) {
	return function callback(req: Request, res: Response, next: NextFunction) {
		Promise.resolve(fn(req, res, next)).catch(next);
	};
}
