import type { GetAllBooksType } from '@/modules/books/book.validator';

export const Books: GetAllBooksType = {
	list: [
		{
			id: 1,
			title: 'The Great Gatsby',
			author: 'F. Scott Fitzgerald',
			genre: 'Classic Fiction',
		},
		{
			id: 2,
			title: 'To Kill a Mockingbird',
			author: 'Harper Lee',
			genre: 'Historical Fiction',
		},
		{
			id: 3,
			title: '1984',
			author: 'George Orwell',
			genre: 'Dystopian',
		},
		{
			id: 4,
			title: 'The Hobbit',
			author: 'J.R.R. Tolkien',
			genre: 'Fantasy',
		},
		{
			id: 5,
			title: 'Atomic Habits',
			author: 'James Clear',
			genre: 'Self Help',
		},
	],
};
