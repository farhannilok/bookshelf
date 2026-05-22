import express, { type Router } from 'express';
import validateRequest from '@/middlewares/req.validation.middleware';
import {
	addBook,
	getAllBooks,
	updateBook,
} from '@/modules/books/book.controller';
import { BookSchema } from '@/modules/books/book.validator';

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
	validateRequest(BookSchema.omit({ id: true })),
	updateBook,
);

export default bookRouter;
