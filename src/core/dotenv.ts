import dotenv from 'dotenv';

export const dotenvConfig = dotenv.config({
	path: ['.env', '.env.development', '.env.production'],
	quiet: process.env.NODE_ENV !== 'development',
});
