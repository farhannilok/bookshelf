import express, { type Request, type Response } from 'express';
const app = express();
const port = 3000;

app.get('/', (_req: Request, res: Response) => {
	res.send('Hello World');
});

app.get('/health', (_req: Request, res: Response) => {
	res.send({ status: 'ok' });
});

app.listen(port, () => {
	console.log(`App is running on port: ${port}`);
});
