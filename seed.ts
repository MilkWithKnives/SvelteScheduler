import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { organizations, user as userTable, shiftTemplates } from './src/lib/server/db/schema';
import { readFileSync } from 'fs';
import { join } from 'path';

const DATABASE_URL = process.env.DATABASE_URL!;

// Load CA certificate
const caCertPath = join(process.cwd(), 'ca-certificate.crt');
const ca = readFileSync(caCertPath, 'utf-8');

const client = postgres(DATABASE_URL, {
	ssl: {
		rejectUnauthorized: true,
		ca
	}
});

const db = drizzle(client);

async function seed() {
	console.log('🌱 Seeding database...');

	// Create organization
	const [org] = await db.insert(organizations).values({
		name: 'Demo Company',
		slug: 'demo-company',
		timezone: 'America/New_York'
	}).returning();

	console.log('✅ Created organization:', org.id);

	// Create employees
	const employees = await db.insert(userTable).values([
		{
			id: 'user-1',
			organizationId: org.id,
			email: 'john@demo.com',
			username: 'johndoe',
			passwordHash: 'temp',
			fullName: 'John Doe',
			phone: '555-0101',
			role: 'manager',
			department: 'Operations',
			position: 'Manager',
			hourlyRate: '35.00',
			maxHoursPerWeek: 40,
			minHoursPerWeek: 30,
			skills: ['Manager', 'Training', 'Inventory'],
			isActive: true
		},
		{
			id: 'user-2',
			organizationId: org.id,
			email: 'jane@demo.com',
			username: 'janesmith',
			passwordHash: 'temp',
			fullName: 'Jane Smith',
			phone: '555-0102',
			role: 'employee',
			department: 'Operations',
			position: 'Supervisor',
			hourlyRate: '28.00',
			maxHoursPerWeek: 40,
			minHoursPerWeek: 20,
			skills: ['Cashier', 'Customer Service', 'Training'],
			isActive: true
		},
		{
			id: 'user-3',
			organizationId: org.id,
			email: 'bob@demo.com',
			username: 'bobwilson',
			passwordHash: 'temp',
			fullName: 'Bob Wilson',
			phone: '555-0103',
			role: 'employee',
			department: 'Operations',
			position: 'Associate',
			hourlyRate: '22.00',
			maxHoursPerWeek: 35,
			minHoursPerWeek: 15,
			skills: ['Cashier', 'Stocking'],
			isActive: true
		}
	]).returning();

	console.log('✅ Created', employees.length, 'employees');

	// Create shift templates
	const templates = await db.insert(shiftTemplates).values([
		{
			organizationId: org.id,
			name: 'Morning Shift',
			code: 'AM',
			description: 'Early morning shift',
			startTime: '08:00',
			endTime: '16:00',
			breakMinutes: 30,
			minEmployees: 2,
			maxEmployees: 5,
			color: '#3b82f6'
		},
		{
			organizationId: org.id,
			name: 'Evening Shift',
			code: 'PM',
			description: 'Evening shift',
			startTime: '16:00',
			endTime: '00:00',
			breakMinutes: 30,
			minEmployees: 2,
			maxEmployees: 4,
			color: '#8b5cf6'
		}
	]).returning();

	console.log('✅ Created', templates.length, 'shift templates');

	console.log('\n📋 Organization ID:', org.id);
	console.log('Use this ID in the UI: ' + org.id);

	await client.end();
	console.log('✅ Seeding complete!');
}

seed().catch(console.error);
