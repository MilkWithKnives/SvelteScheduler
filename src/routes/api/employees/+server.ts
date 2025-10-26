import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { db } from '$lib/server/db';
import { user as userTable } from '$lib/server/db/schema';
import { eq, and, desc } from 'drizzle-orm';
import { mockEmployees } from '$lib/mock-data';

// GET /api/employees - List all employees
export const GET: RequestHandler = async ({ locals, url }) => {
	if (!db) {
		// Return mock data for demo
		return json({ success: true, data: mockEmployees });
	}

	try {
		// TODO: Get organizationId from session
		const organizationId = url.searchParams.get('organizationId');

		if (!organizationId) {
			return json({ error: 'organizationId required' }, { status: 400 });
		}

		const employees = await db
			.select()
			.from(userTable)
			.where(eq(userTable.organizationId, organizationId))
			.orderBy(desc(userTable.createdAt));

		return json({
			success: true,
			data: employees
		});
	} catch (error) {
		console.error('Error fetching employees:', error);
		return json({
			success: false,
			error: 'Failed to fetch employees'
		}, { status: 500 });
	}
};

// POST /api/employees - Create new employee
export const POST: RequestHandler = async ({ request, locals }) => {
	if (!db) {
		// Mock mode - simulate successful creation
		const body = await request.json();
		return json({
			success: true,
			data: {
				id: `emp-${Date.now()}`,
				...body,
				createdAt: new Date(),
				updatedAt: new Date()
			},
			message: 'Employee created (demo mode - not persisted)'
		}, { status: 201 });
	}

	try {
		const body = await request.json();
		const {
			organizationId,
			email,
			username,
			fullName,
			phone,
			role,
			department,
			position,
			hireDate,
			hourlyRate,
			overtimeRate,
			maxHoursPerWeek,
			minHoursPerWeek,
			skills,
			certifications,
			availability,
			preferences
		} = body;

		// TODO: Hash password properly
		const passwordHash = 'temp'; // This should use argon2 hashing

		const [newEmployee] = await db
			.insert(userTable)
			.values({
				id: crypto.randomUUID(),
				organizationId,
				email,
				username,
				fullName,
				passwordHash,
				phone,
				role: role || 'employee',
				department,
				position,
				hireDate,
				hourlyRate,
				overtimeRate,
				maxHoursPerWeek: maxHoursPerWeek || 40,
				minHoursPerWeek: minHoursPerWeek || 0,
				skills: skills || [],
				certifications: certifications || [],
				availability: availability || {},
				preferences: preferences || {},
				isActive: true
			})
			.returning();

		return json({
			success: true,
			data: newEmployee
		}, { status: 201 });
	} catch (error) {
		console.error('Error creating employee:', error);
		return json({
			success: false,
			error: 'Failed to create employee'
		}, { status: 500 });
	}
};
