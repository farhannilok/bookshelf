import cors from 'cors';

export default () =>
	cors({
		origin: 'localhost:5173',
		methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
		allowedHeaders: ['Authorization', 'Content-Type'],
		exposedHeaders: ['Authorization', 'Content-Type'],
	});
