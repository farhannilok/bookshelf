import type { NextFunction, Request, Response } from 'express';
import { HttpException } from '@/exceptions/http.exception';
import service from '@/modules/books/book.service';
import type { BookType } from '@/modules/books/book.validator';
import { Books } from '@/public/data';

export function getAllBooks(_req: Request, res: Response, _next: NextFunction) {
	if (!Books || Books.list.length === 0)
		throw new HttpException(400, 'No books found');
	return res.status(200).json(Books);
}

export function addBook(req: Request, res: Response) {
	const payload = req.valid?.body as Omit<BookType, 'id'>;
	const result = service.addBook(payload);
	if (result.success) {
		return res.status(200).json({ message: 'Book added successfully' });
	} else {
		return res.status(409).json({ message: 'This book already exist' });
	}
}

export function updateBook(req: Request, res: Response) {
	const { id } = req.valid?.params as Pick<BookType, 'id'>;
	const payload = req.valid?.body as Omit<BookType, 'id'>;

	if (!id) throw new HttpException(400, 'No such record available');
	if (!payload) throw new HttpException(400, 'Invalid payload');

	const isSuccessfull = service.updateBook(
		Number.parseInt(id.toString(), 10),
		payload,
	);

	if (!isSuccessfull)
		throw new HttpException(400, 'Failed to update book record');

	return res.status(200).json({ message: 'Successfully updated book record' });
}
