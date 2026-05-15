import type { NextFunction, Request, Response } from 'express';
import { HttpException } from '@/exceptions/http.exception';

export function errorMiddleware(
	err: HttpException | Error,
	_req: Request,
	res: Response,
	next: NextFunction,
) {
	if (res.headersSent) {
		next(err);
	}
	const statusCode = err instanceof HttpException ? err.status : 500;
	const message = err.message ?? 'Something Went Wrong';

	res.status(statusCode).json({ message, status: 'error' });
}
