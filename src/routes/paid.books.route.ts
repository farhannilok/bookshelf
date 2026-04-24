import express, {
	// type NextFunction,
	type Request,
	type Response,
	type Router,
} from 'express';
import { verifyToken } from '@/middlewares/auth.middleware';
import { Books } from '@/public/mock.book';

const router: Router = express.Router();

router.use(verifyToken);

router.get('/paid', (_req: Request, res: Response) => {
	res.status(200).json(Books);
});

export default router;
