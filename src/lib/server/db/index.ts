import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';
import { env } from '$env/dynamic/private';
import { readFileSync } from 'fs';
import { join } from 'path';

// Make database optional for demo purposes
let db: ReturnType<typeof drizzle> | null = null;

// Only connect if DATABASE_URL is valid and not a placeholder
const isValidDbUrl = env.DATABASE_URL &&
	!env.DATABASE_URL.includes('user:password@host');

if (isValidDbUrl) {
	try {
		// Load CA certificate for SSL connection
		const caCertPath = join(process.cwd(), 'ca-certificate.crt');
		let sslConfig: any = { rejectUnauthorized: true };

		try {
			const ca = readFileSync(caCertPath, 'utf-8');
			sslConfig = {
				rejectUnauthorized: true,
				ca
			};
		} catch (certError) {
			console.warn('CA certificate not found, using default SSL config');
		}

		const client = postgres(env.DATABASE_URL, {
			ssl: sslConfig,
			connect_timeout: 10
		});

		db = drizzle(client, { schema });
		console.log('✅ Database connected successfully');
	} catch (error) {
		console.error('Database connection failed, using mock data:', error);
		db = null;
	}
}

export { db };
