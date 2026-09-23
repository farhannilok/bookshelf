import AppDataSource from '@/provider/app.data.source';
import type { QueryResult, QueryResultRow } from 'pg';

abstract class BaseRepository<T extends QueryResultRow> {
	protected abstract readonly tableName: string;

	async query(
		queryString: string,
		params?: unknown[],
	): Promise<QueryResult<T>> {
		return AppDataSource.query(queryString, params);
	}

	// returns all list as an array of object
	async findAll(params?: unknown[]): Promise<T[]> {
		const data = await this.query(
			`SELECT id, title, author, genre,
			 created_at AS "createdAt",
			 updated_at AS "updatedAt",
			 summary FROM ${this.tableName}`,
			params,
		);

		return data.rows;
	}

	async findById(id: string): Promise<T | null> {
		const data = await this.query(
			`SELECT * FROM ${this.tableName} WHERE id = $1`,
			[id],
		);
		return data.rows[0] ?? null;
	}
}

export default BaseRepository;
