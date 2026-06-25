import express, { type Request, type Response, type Router } from 'express';
import validateRequest from '@/middlewares/req.validation.middleware';
import {
	addBook,
	deleteBook,
	getAllBooks,
	updateBook,
} from '@/modules/books/book.controller';
import { BookSchema, UpdateBookSchema } from '@/modules/books/book.validator';
import AppDataSource from '@/provider/app.data.source';

const bookRouter: Router = express.Router({ mergeParams: true });

bookRouter.get('/', getAllBooks);
bookRouter.get('/list', async (_req: Request, res: Response) => {
	try {
		const client = await AppDataSource.connect();
		const books = await client.query('SELECT * FROM books');
		console.log('Books list', books.rows);
		res.status(200).json(books.rows);
	} catch (err) {
		console.log('From catch block', err);
		throw err;
	}
});

bookRouter.post('/', validateRequest(BookSchema.omit({ id: true })), addBook);

bookRouter.patch(
	'/:id',
	validateRequest(BookSchema.pick({ id: true }), 'params'),
	validateRequest(UpdateBookSchema),
	updateBook,
);

bookRouter.delete(
	'/:id',
	validateRequest(BookSchema.pick({ id: true }), 'params'),
	deleteBook,
);

export default bookRouter;
