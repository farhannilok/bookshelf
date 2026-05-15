import express, { type Request, type Response } from 'express';
import { config } from '@/config';
import { errorMiddleware } from '@/middlewares/error.middleware';

const app = express();
const port = config.APP.PORT;

app.get('/', (_req: Request, res: Response) => {
	res.send('Hello World');
});

app.get('/health', (_req: Request, res: Response) => {
	res.send({ status: 'ok' });
});

// added error handling middleware at the very last to catch error
app.use(errorMiddleware);

app.listen(port, () => {
	console.log(`App is running on port: ${port}`);
});
