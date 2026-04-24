import z from 'zod';

export const RegisterSchema = z.object({
	email: z.email(),
	username: z
		.string()
		.min(3, 'username must be atleast 3 characters.')
		.max(80, 'username can not be atleast 80 characters.'),
	password: z
		.string()
		.min(6, 'password must be atleast 6 characters.')
		.max(80, 'password can not be atleast 80 characters.'),
});

export type RegisterType = z.infer<typeof RegisterSchema>;
