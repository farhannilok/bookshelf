import z from 'zod';

export const BookSchema = z.object({
	id: z.uuidv7(),
	title: z.string().min(2, 'Title required'),
	author: z.string().min(2, 'Author name is required'),
	genre: z.string().optional(),
	summary: z.string().optional(),
	createdAt: z.iso.datetime().optional(),
	updatedAt: z.iso.datetime().optional(),
});

export const CreateBookSchema = BookSchema.omit({
	id: true,
	createdAt: true,
	updatedAt: true,
});

export const BookListSchema = z.array(BookSchema);

export const UpdateBookSchema = BookSchema.omit({
	id: true,
	createdAt: true,
	updatedAt: true,
})
	.partial()
	.refine((data) => Object.keys(data).length > 0, {
		error: 'At least one property must be provided',
	});

export type Book = z.infer<typeof BookSchema>;
export type BookList = z.infer<typeof BookListSchema>;
export type CreatedBookInput = z.infer<typeof CreateBookSchema>;
export type UpdateBookInput = z.infer<typeof UpdateBookSchema>;
