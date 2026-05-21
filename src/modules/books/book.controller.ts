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

export function addBooks(req: Request, res: Response) {
	const payload = req.valid?.body as Omit<BookType, 'id'>;
	const result = service.addBook(payload);
	if (result.success) {
		return res.status(200).json({ message: 'Book added successfully' });
	} else {
		return res.status(409).json({ message: 'This book already exist' });
	}
}
