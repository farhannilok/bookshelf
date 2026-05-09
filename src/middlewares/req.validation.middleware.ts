import { z } from 'zod';
import type { Request, Response, NextFunction } from 'express';

type RequestTarget = 'body' | 'query' | 'params';

export class AppError extends Error {
	constructor(
		public statusCode: number,
		message: string,
		public details?: unknown,
	) {
		super(message);

		Object.setPrototypeOf(this, AppError.prototype);
	}
}

export class ValidationError extends AppError {
	constructor(message: string, details?: unknown) {
		super(400, message, details);

		Object.setPrototypeOf(this, ValidationError.prototype);
	}
}

export function validate<T extends z.ZodType>(
	schema: T,
	target: RequestTarget,
) {
	return async (req: Request, _res: Response, next: NextFunction) => {
		const result = await schema.safeParseAsync(req[target]);

		if (!result.success) {
			throw new ValidationError(
				`Invalid ${target}`,
				z.treeifyError(result.error),
			);
		}

		req[target] = result.data;

		next();
	};
}
