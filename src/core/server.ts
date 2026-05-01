import express, { type Request, type Response } from 'express';
import { config } from '@/config';
import validateRequest from '@/middlewares/req.validation.middleware';
import { UserSchema, type UserType } from '@/schemas/user';

const app = express();
const port = config.APP.PORT;
app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
	res.send('Hello World');
});

app.post(
	'/user',
	validateRequest(UserSchema, 'query'),
	(req: Request, res: Response) => {
		const parsed = req.valid?.query as UserType;
		res.send(parsed);
	},
);

app.get('/health', (_req: Request, res: Response) => {
	res.send({ status: 'ok' });
});

app.listen(port, () => {
	console.log(`App is running on port: ${port}`);
});
