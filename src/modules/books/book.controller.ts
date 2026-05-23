import type { NextFunction, Request, Response } from 'express';
import { HttpException } from '@/exceptions/http.exception';
import service from '@/modules/books/book.service';
import type { BookType, UpdateBookType } from '@/modules/books/book.validator';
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
	const payload = req.valid?.body as UpdateBookType;

	const result = service.updateBook(id, payload);
	if (!result.success)
		throw new HttpException(400, 'No such book record found to update');

	return res.status(200).json({ message: 'Successfully updated book record' });
}

export function deleteBook(req: Request, res: Response) {
	const { id } = req.valid?.params as Pick<BookType, 'id'>;
	const result = service.deleteBook(id);
	if (!result.success)
		throw new HttpException(
			400,
			'Unable to delete the book record. Please try again',
		);
	return res.status(200).json({ message: 'Successfully deleted book record' });
}
