import type { NextFunction, Request, Response } from 'express';
import BOOK_RESPONSE from '@/constants/response/book/book.response';
import { HttpException } from '@/exceptions/http.exception';
import service from '@/modules/books/book.service';
import type { Books, UpdateBookType } from '@/modules/books/book.validator';

export async function getAllBooks(
	_req: Request,
	res: Response,
	_next: NextFunction,
) {
	const data = await service.getAllBooks();
	return res
		.status(200)
		.json({ data, message: BOOK_RESPONSE.FETCH_SUCCESSFUL });
}

export async function addBook(req: Request, res: Response) {
	const payload = req.valid?.body as Omit<Books, 'id'>;
	const result = await service.addBook(payload);
	return res
		.status(200)
		.json({ message: BOOK_RESPONSE.CREATE_SUCCESSFUL, data: result });
}

export async function updateBook(req: Request, res: Response) {
	const { id } = req.valid?.params as Pick<Books, 'id'>;
	const payload = req.valid?.body as UpdateBookType;

	const result = await service.updateBook(id, payload);

	return res.status(200).json({
		message: BOOK_RESPONSE.UPDATE_SUCCESSFUL,
		data: result,
	});
}

export async function deleteBook(req: Request, res: Response) {
	const { id } = req.valid?.params as Pick<Books, 'id'>;
	const result = await service.deleteBook(id);
	if (!result.success)
		throw new HttpException(400, BOOK_RESPONSE.DELETE_FAILED);
	return res.status(200).json({ message: BOOK_RESPONSE.DELETE_SUCCESSFUL });
}
