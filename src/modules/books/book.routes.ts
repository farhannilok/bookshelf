import express, { type Router } from 'express';
import validateRequest from '@/middlewares/req.validation.middleware';
import { addBooks, getAllBooks } from '@/modules/books/book.controller';
import { BookSchema } from '@/modules/books/book.validator';

const bookRouter: Router = express.Router({ mergeParams: true });

bookRouter.get('/', getAllBooks);

bookRouter.post(
	'/add',
	validateRequest(BookSchema.omit({ id: true })),
	addBooks,
);

export default bookRouter;
