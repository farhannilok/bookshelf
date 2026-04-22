import z from 'zod';

const AppSchema = z.object({
	PORT: z.coerce.number().default(3000),
});

const NodeSchema = z.object({
	ENV: z.enum(['development', 'production', 'test']).default('development'),
});

export const ConfigSchema = z.object({
	APP: AppSchema,
	NODE: NodeSchema,
});

export type ConfigType = z.infer<typeof ConfigSchema>;
