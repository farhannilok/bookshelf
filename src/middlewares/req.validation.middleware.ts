import type { NextFunction, Request, Response } from 'express';
import type { ZodType } from 'zod';

export default function validateRequest(
	schema: ZodType,
	target: 'params' | 'query' | 'body' = 'body',
) {
	return function validation(req: Request, res: Response, next: NextFunction) {
		const result = schema.safeParse(req[target]);
		if (!result.success) {
			res.status(400).json({
				errors: result.error.issues.map((iss) => ({
					field: iss.path.join(''),
					message: iss.message,
				})),
			});
		}

		// created a valid property to the req object to avoid 'no such property called valid' error
		if (!req.valid) req.valid = {};
		// attached the validated data into the 'valid' property respective field (e.g params, query, body) in the request
		req.valid[target] = result.data;
		next();
	};
}
