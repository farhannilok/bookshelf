import type { MessageName } from '@/types/db.error.names.types';
import { DatabaseError } from 'pg';

class DBException extends DatabaseError {
	constructor(
		message: string,
		public override severity: string | undefined,
		public override code: string | undefined,
		length: number,
		name: MessageName,
		public override table: string | undefined,
		public operation: 'read' | 'write',
	) {
		super(message, length, name);
	}
}

export default DBException;
