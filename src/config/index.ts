import { ConfigSchema, type ConfigType } from './config.schema';

export const config: ConfigType = ConfigSchema.parse({
	APP: {
		PORT: process.env.PORT,
	},
	NODE: {
		ENV:
			(process.env.NODE_ENV as 'development' | 'production' | 'test') ??
			'development',
	},
});
