import dotenv from 'dotenv';
import { ConfigSchema, type ConfigType } from './config.schema';

// load .env file to process object
dotenv.config({
	path: ['.env', '.env.development', '.env.production'],
	quiet: process.env.NODE_ENV !== 'development',
});

export const config: ConfigType = ConfigSchema.parse({
	APP: {
		PORT: process.env.PORT,
	},
	NODE: {
		ENV: (process.env.NODE_ENV as 'development' | 'production' | 'test') ?? 'development',
	},
	SECURITY: {
		JWT_ACCESS_TOKEN_SECRET: process.env.JWT_ACCESS_TOKEN_SECRET,
		JWT_REFRESH_TOKEN_SECRET: process.env.JWT_REFRESH_TOKEN_SECRET,
	},
});
