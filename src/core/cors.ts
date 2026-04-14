import cors from 'cors';

export default () =>
	cors({
		origin: 'localhost:5173',
		allowedHeaders: ['Authorization', 'Content-Type'],
		exposedHeaders: ['Authorization', 'Content-Type'],
	});
