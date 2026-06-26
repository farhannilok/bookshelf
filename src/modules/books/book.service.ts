import type { Books, EditBook } from '@/modules/books/book.validator';
import BookRepository from './book.repository';
import { HttpException } from '@/exceptions/http.exception';
import BOOK_RESPONSE from '@/constants/response/book/book.response';

class BookService {
	private static instance: BookService;
	private repository = BookRepository.getInstance();

	static getInstance() {
		if (!BookService.instance) {
			BookService.instance = new BookService();
		}
		return BookService.instance;
	}

	async getAllBooks() {
		const books = await this.repository.findAll();
		if (!books || books.length === 0)
			throw new HttpException(404, BOOK_RESPONSE.NOT_FOUND);
		return books;
	}

	async addBook(payload: Omit<Books, 'id' | 'createdAt' | 'updatedAt'>) {
		// const isBookExist = this.findBookByTitle(payload.title);
		// if (isBookExist) return { success: false };
		// const book = { id: Date.now(), ...payload };

		// Books.list.push(book);
		// return { success: true };
		const book = await this.repository.findByTitle(payload.title);
		if (book && book.title.toLowerCase() === payload.title.toLowerCase()) {
			throw new HttpException(409, BOOK_RESPONSE.ALREADY_EXIST);
		}
		return this.repository.create(payload);
	}

	async updateBook(id: string, payload: EditBook) {
		const foundBook = await this.repository.findById(id);
		if (!foundBook) throw new HttpException(404, BOOK_RESPONSE.NOT_FOUND);

		const data = {
			...foundBook,
			...payload,
		};

		// update the book data
		return this.repository.update(id, data);
	}

	async deleteBook(id: string) {
		const foundBook = await this.repository.findById(id);
		console.log('foundBook', foundBook);
		if (!foundBook) throw new HttpException(400, BOOK_RESPONSE.NOT_FOUND);
		await this.repository.delete(id);
		return { success: true };
	}
}

export default BookService.getInstance();
