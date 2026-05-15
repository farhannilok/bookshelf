export class HttpException extends Error {
	constructor(
		public status: number,
		public override message: string,
	) {
		super(message);
		this.status = status;
	}
}
