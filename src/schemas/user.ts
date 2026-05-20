import z from 'zod';

export const UserSchema = z.object({
	name: z.string().min(2, 'Name must be at least 2 characters'),
	email: z.email('Invalid email address'),
	age: z.coerce.number().int().min(18, 'You must be at least 18'),
});

export type UserType = z.output<typeof UserSchema>;
