import express, { type Request, type Response } from 'express';
import { config } from '@/config';
import { createAccessToken } from '@/middlewares/auth.middleware';
import router from '@/routes/paid.books.route';
import { RegisterSchema, type RegisterType } from '@/schema/register.schema';

const app = express();
const port = config.APP.PORT;
app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
	res.send('Hello World');
});

app.post('/register', (req: Request, res: Response) => {
	const result = RegisterSchema.safeParse(req.body);

	if (!result.success) res.status(401).json({ error: result.error.flatten });

	const { email, username, password } = result.data as RegisterType;

	if (!email || !username || !password) res.status(400).json({ message: 'Wrong Credentials' });

	const accessToken = createAccessToken({ email, username });

	res.status(200).json({ access: accessToken });
});

app.use('/books', router);

app.get('/health', (_req: Request, res: Response) => {
	res.send({ status: 'ok' });
});

app.listen(port, () => {
	console.log(`App is running on port: ${port}`);
});
