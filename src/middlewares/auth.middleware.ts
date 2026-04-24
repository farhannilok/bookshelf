import type { NextFunction, Request, Response } from 'express';
import jwt, { type JwtPayload } from 'jsonwebtoken';
import { config } from '@/config';

interface UserPayload {
	email: string;
	username: string;
}

interface ExtendedReqest extends Request {
	user: JwtPayload | string;
}

export function createAccessToken(payload: UserPayload) {
	const token = jwt.sign(payload, config.SECURITY.JWT_ACCESS_TOKEN_SECRET, {
		expiresIn: '2m',
	});
	return token;
}

export function createRefreshToken(payload: { email: string; username: string; password: string }) {
	const token = jwt.sign(payload, config.SECURITY.JWT_REFRESH_TOKEN_SECRET, {
		expiresIn: '2m',
	});
	return token;
}

export function verifyToken(req: Request, res: Response, next: NextFunction) {
	const authorization = req.headers.authorization;

	if (!authorization) res.status(400).json({ message: 'No authorization header found' });
	const token = authorization?.split(' ')[1];

	try {
		const decodedToken = jwt.verify(token as string, config.SECURITY.JWT_ACCESS_TOKEN_SECRET);
		(req as ExtendedReqest).user = decodedToken;
		next();
	} catch (err) {
		console.log(err);
		if (err instanceof jwt.TokenExpiredError) {
			res.status(401).json({ message: 'Token expired' });
		}
		res.status(403).json({ message: 'Authentication failed' });
	}
}
