import z from 'zod';

const AppSchema = z.object({
	PORT: z.coerce.number().default(3000),
});

const NodeSchema = z.object({
	ENV: z.enum(['development', 'production', 'test']).default('development'),
});

const SecuritySecretSchema = z.object({
	JWT_ACCESS_TOKEN_SECRET: z.string().nonempty('JWT_ACCESS_TOKEN_SECRET is requied'),
	JWT_REFRESH_TOKEN_SECRET: z.string().nonempty('JWT_REFRESH_TOKEN_SECRET is requied'),
});

export const ConfigSchema = z.object({
	APP: AppSchema,
	NODE: NodeSchema,
	SECURITY: SecuritySecretSchema,
});

export type ConfigType = z.infer<typeof ConfigSchema>;
