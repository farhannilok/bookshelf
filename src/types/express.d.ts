declare global {
	namespace Express {
		interface Request {
			valid?: {
				body?: unknown;
				query?: unknown;
				params?: unknown;
			};
		}
	}
}

// faked and export to set the global namespace type in ExpressJs Request interface
export {};
