import express, { type Router } from 'express';
import validateRequest from '@/middlewares/req.validation.middleware';
import {
	addBook,
	deleteBook,
	getAllBooks,
	updateBook,
} from '@/modules/books/book.controller';
import { BookSchema, UpdateBookSchema } from '@/modules/books/book.validator';

const bookRouter: Router = express.Router({ mergeParams: true });

bookRouter.get('/', getAllBooks);

bookRouter.post(
	'/add',
	validateRequest(BookSchema.omit({ id: true })),
	addBook,
);

bookRouter.patch(
	'/edit/:id',
	validateRequest(BookSchema.pick({ id: true }), 'params'),
	validateRequest(UpdateBookSchema),
	updateBook,
);

bookRouter.delete(
	'/delete/:id',
	validateRequest(BookSchema.pick({ id: true }), 'params'),
	deleteBook,
);

export default bookRouter;
