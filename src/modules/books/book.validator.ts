import z from 'zod';

export const BookSchema = z.object({
	id: z.coerce.number().min(1, 'Id required'),
	title: z.string().min(2, 'Title required'),
	author: z.string().min(2, 'Author name is required'),
	genre: z.string().optional(),
});

export const GetAllBooksSchema = z.object({
	list: z.array(BookSchema),
});

export const UpdateBookSchema = BookSchema.omit({
	id: true,
})
	.partial()
	.refine((data) => Object.keys(data).length > 0, {
		error: 'At least one property must be provided',
	});

export type GetAllBooksType = z.infer<typeof GetAllBooksSchema>;
export type BookType = z.infer<typeof BookSchema>;
export type UpdateBookType = z.infer<typeof UpdateBookSchema>;
