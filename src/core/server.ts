import express, {
	type NextFunction,
	type Request,
	type Response,
} from 'express';
import { config } from '@/config';
import { UserSchema, type UserType } from '@/schemas/user';
import { AppError, validate } from '@/middlewares/req.validation.middleware';

const app = express();
const port = config.APP.PORT;
app.use(express.json());

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
	if (err instanceof AppError) {
		return res.status(err.statusCode).json({
			error: err.message,
			details: err.details,
		});
	}

	console.error(err);

	return res.status(500).json({
		error: 'Internal Server Error',
	});
});

app.get('/', (_req: Request, res: Response) => {
	res.send('Hello World');
});

app.post(
	'/user',
	validate(UserSchema, 'query'),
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
