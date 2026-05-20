import z from 'zod';

const getAllBooksSchema = z.object({
	id: z.number().min(1, 'Id required'),
	title: z.string().min(2, 'Title required'),
	author: z.string().min(2, 'Author name is required'),
	genre: z.string().optional(),
});

export type getAllBooksType = z.infer<typeof getAllBooksSchema>;
