import type { NextFunction, Request, Response } from 'express';
import BOOK_RESPONSE from '@/constants/response/book/book.response';
import { HttpException } from '@/exceptions/http.exception';
import service from '@/modules/books/book.service';
import type { BookType, UpdateBookType } from '@/modules/books/book.validator';
import { Books } from '@/public/data';

export function getAllBooks(_req: Request, res: Response, _next: NextFunction) {
	if (!Books || Books.list.length === 0)
		throw new HttpException(400, BOOK_RESPONSE.NOT_FOUND);
	return res.status(200).json(Books);
}

export function addBook(req: Request, res: Response) {
	const payload = req.valid?.body as Omit<BookType, 'id'>;
	const result = service.addBook(payload);
	if (result.success) {
		return res.status(200).json({ message: BOOK_RESPONSE.CREATE_SUCCESSFUL });
	} else {
		return res.status(409).json({ message: BOOK_RESPONSE.ALREADY_EXIST });
	}
}

export function updateBook(req: Request, res: Response) {
	const { id } = req.valid?.params as Pick<BookType, 'id'>;
	const payload = req.valid?.body as UpdateBookType;

	const result = service.updateBook(id, payload);
	if (!result.success) throw new HttpException(400, BOOK_RESPONSE.NOT_FOUND);

	return res.status(200).json({ message: BOOK_RESPONSE.UPDATE_SUCCESSFUL });
}

export function deleteBook(req: Request, res: Response) {
	const { id } = req.valid?.params as Pick<BookType, 'id'>;
	const result = service.deleteBook(id);
	if (!result.success)
		throw new HttpException(400, BOOK_RESPONSE.DELETE_FAILED);
	return res.status(200).json({ message: BOOK_RESPONSE.DELETE_SUCCESSFUL });
}
