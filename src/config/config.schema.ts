import z from 'zod';

const AppSchema = z.object({
	PORT: z.coerce.number().default(3000),
});

const NodeSchema = z.object({
	ENV: z.enum(['development', 'production', 'test']).default('development'),
});

export const DBSchema = z.object({
	USER: z.string().min(1, { error: 'DB user required' }),
	PORT: z.coerce.number().default(5432),
	PASSWORD: z.string().min(1, { error: 'DB password required' }),
	NAME: z.string().min(1, { error: 'DB name required' }),
	HOST: z.string().min(1, { error: 'DB host required' }),
});

export const ConfigSchema = z.object({
	APP: AppSchema,
	NODE: NodeSchema,
	DB: DBSchema,
});

export type ConfigType = z.infer<typeof ConfigSchema>;
