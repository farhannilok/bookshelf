import { config } from '@/config';
import { Pool } from 'pg';

const AppDataSource = new Pool({
	user: config.DB.USER,
	database: config.DB.NAME,
	port: config.DB.PORT,
	host: config.DB.HOST,
	password: config.DB.PASSWORD,
	ssl: false,
});

export default AppDataSource;
