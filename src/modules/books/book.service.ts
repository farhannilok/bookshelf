import type { BookType, UpdateBookType } from '@/modules/books/book.validator';
import { Books } from '@/public/data';

class BookService {
	private static instance: BookService;

	static getInstance() {
		if (!BookService.instance) {
			BookService.instance = new BookService();
		}
		return BookService.instance;
	}

	findBookByTitle(title: string): BookType | undefined {
		return Books.list.find((b) => b.title === title);
	}

	addBook(payload: Omit<BookType, 'id'>): { success: boolean } {
		const isBookExist = this.findBookByTitle(payload.title);
		if (isBookExist) return { success: false };
		const book = { id: Date.now(), ...payload };

		Books.list.push(book);
		return { success: true };
	}

	findBookById(id: number) {
		return Books.list.find((b) => b.id === id);
	}

	updateBook(id: number, payload: UpdateBookType): { success: boolean } {
		const foundBook = this.findBookById(id);
		if (!foundBook) return { success: false };

		const data: BookType = {
			...foundBook,
			title: payload.title || foundBook.title,
			author: payload.author || foundBook.author,
			genre: payload.genre || foundBook.genre,
		};
		// filter and replace with new data
		Books.list = [data, ...Books.list.filter((b) => b.id !== id)];
		return { success: true };
	}

	deleteBook(id: number): { success: boolean } {
		const foundBook = this.findBookById(id);
		if (!foundBook) return { success: false };
		Books.list = Books.list.filter((b) => b.id !== id);
		return { success: true };
	}
}

export default BookService.getInstance();
