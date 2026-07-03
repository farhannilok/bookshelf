import express, { type Router } from 'express';
import validateRequest from '@/middlewares/req.validation.middleware';
import {
	addBook,
	deleteBook,
	getAllBooks,
	updateBook,
} from '@/modules/books/book.controller';
import { BookSchema, UpdateBookSchema } from '@/modules/books/book.validator';
import { asyncErrorHandler } from '@/utils/async.error.handler';

const bookRouter: Router = express.Router({ mergeParams: true });

bookRouter.get('/', asyncErrorHandler(getAllBooks));

bookRouter.post(
	'/',
	validateRequest(BookSchema.omit({ id: true })),
	asyncErrorHandler(addBook),
);

bookRouter.patch(
	'/:id',
	validateRequest(BookSchema.pick({ id: true }), 'params'),
	validateRequest(UpdateBookSchema),
	asyncErrorHandler(updateBook),
);

bookRouter.delete(
	'/:id',
	validateRequest(BookSchema.pick({ id: true }), 'params'),
	asyncErrorHandler(deleteBook),
);

export default bookRouter;
