import z from 'zod';

const AppSchema = z.object({
	PORT: z.coerce.number().default(3000),
});

const NodeSchema = z.object({
	ENV: z.enum(['development', 'production', 'test']).default('development'),
});

export const DBSchema = z.object({
	USER: z.string().nonempty(),
	PORT: z.coerce.number().default(5432),
	PASSWORD: z.string().nonempty(),
	NAME: z.string().nonempty(),
	HOST: z.string().nonempty(),
});

export const ConfigSchema = z.object({
	APP: AppSchema,
	NODE: NodeSchema,
	DB: DBSchema,
});

export type ConfigType = z.infer<typeof ConfigSchema>;
