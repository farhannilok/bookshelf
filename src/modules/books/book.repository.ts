import BaseRepository from '@/repository/base.repository';
import type { Books } from './book.validator';

class BookRepository extends BaseRepository<Books> {
	protected override tableName = 'books';
	private static instance: BookRepository;
	constructor() {
		super();
	}

	static getInstance() {
		if (!BookRepository.instance) {
			BookRepository.instance = new BookRepository();
		}
		return BookRepository.instance;
	}

	override async findAll() {
		return super.findAll();
	}

	async findOne(id: string) {
		return super.findById(id);
	}
	// adding a book record to books table
	async create(
		payload: Omit<Books, 'id' | 'createdAt' | 'updatedAt'>,
	): Promise<Books | null> {
		const { title, author, genre, summery } = payload;
		const data = await super.query(
			`INSERT INTO ${this.tableName}
      (title, author, genre, summery) VALUES ($1, $2, $3, $4) RETURNING *`,
			[title, author, genre, summery],
		);
		return data.rows[0] ?? null;
	}

	async findByTitle(title: string): Promise<Books | null> {
		const data = await super.query(
			`SELECT * FROM ${this.tableName} WHERE title = $1`,
			[title],
		);
		return data.rows[0] ?? null;
	}
}

export default BookRepository;
