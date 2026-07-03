import BaseRepository from '@/repository/base.repository';
import type { Book, UpdateBookInput } from './book.validator';
import { DatabaseError } from 'pg';
import DbException from '@/exceptions/db.exception';

class BookRepository extends BaseRepository<Book> {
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

	override async findById(id: string) {
		return super.findById(id);
	}
	// adding a book record to books table
	async create(
		payload: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>,
	): Promise<Book | null> {
		try {
			const { title, author, genre, summary } = payload;
			const data = await super.query(
				`INSERT INTO ${this.tableName}
          (title, author, genre, summary)
          VALUES ($1, $2, $3, $4) RETURNING id,
          title, author, genre, created_at AS "createdAt",
          updated_at AS "updatedAt", summary`,
				[title, author, genre, summary],
			);
			return data.rows[0] ?? null;
		} catch (err) {
			if (err instanceof DatabaseError) {
				throw new DbException(
					`${this.tableName} table not found`,
					err.severity,
					err.code,
					err.length,
					err.name,
					this.tableName,
					'write',
				);
			}
		}
		return null;
	}

	async update(id: string, payload: UpdateBookInput) {
		const { title, author, genre, summary } = payload;
		const data = super.query(
			`
      UPDATE ${this.tableName} SET
      title = $1,
      author = $2,
      genre = $3,
      summary = $4,
      updated_at = NOW()
      WHERE id = $5
      RETURNING id,
      title,
      author,
      genre,
      created_at as "createdAt",
      updated_at AS "updatedAt",
      summary
      `,
			[title, author, genre, summary, id],
		);
		return (await data).rows[0];
	}

	async findByTitle(title: string): Promise<Book | null> {
		try {
			const data = await super.query(
				`SELECT * FROM ${this.tableName} WHERE title = $1`,
				[title],
			);
			return data.rows[0] ?? null;
		} catch (err) {
			if (err instanceof DatabaseError) {
				throw new DbException(
					`${this.tableName} table not found`,
					err.severity,
					err.code,
					err.length,
					err.name,
					this.tableName,
					'write',
				);
			}
		}
		return null;
	}

	async delete(id: string) {
		return super.query(
			`
      DELETE FROM ${this.tableName}
      WHERE id = $1
      `,
			[id],
		);
	}
}

export default BookRepository;
