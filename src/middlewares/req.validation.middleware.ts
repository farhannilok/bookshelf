import type { NextFunction, Request, Response } from 'express';
import type { ZodType } from 'zod';

export default function requestValidator<T>(
	schema: ZodType<T>,
	target: 'params' | 'query' | 'body' = 'body',
) {
	return function validation(req: Request, res: Response, next: NextFunction) {
		const requestData =
			target === 'body'
				? req.body
				: target === 'params'
					? req.params
					: req.query;
		const parsed = schema.safeParse(requestData);

		if (!parsed.success) {
			res.status(400).json({});
		}
		next();
	};
}
