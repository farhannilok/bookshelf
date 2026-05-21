import type { BookType } from '@/modules/books/book.validator';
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
}

export default BookService.getInstance();
