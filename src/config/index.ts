import { ConfigSchema, type ConfigType } from './config.schema';
import dotenv from 'dotenv';

// load .env file to node process object
dotenv.config({
	path: ['.env', '.env.development', '.env.production'],
	quiet: process.env.NODE_ENV !== 'development',
});

export const config: ConfigType = ConfigSchema.parse({
	APP: {
		PORT: process.env.PORT,
	},
	NODE: {
		ENV:
			(process.env.NODE_ENV as 'development' | 'production' | 'test') ??
			'development',
	},
	DB: {
		USER: process.env.DB_USER,
		PORT: process.env.DB_PORT,
		PASSWORD: process.env.DB_PASSWORD,
		NAME: process.env.DB_NAME,
		HOST: process.env.DB_HOST,
	},
});
