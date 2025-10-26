import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { db } from '$lib/server/db';
import { user as userTable } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';

// GET /api/employees/[id] - Get employee by ID
export const GET: RequestHandler = async ({ params }) => {
	if (!db) {
		return json({ error: 'Database not configured' }, { status: 500 });
	}

	try {
		const [employee] = await db
			.select()
			.from(userTable)
			.where(eq(userTable.id, params.id))
			.limit(1);

		if (!employee) {
			return json({
				success: false,
				error: 'Employee not found'
			}, { status: 404 });
		}

		return json({
			success: true,
			data: employee
		});
	} catch (error) {
		console.error('Error fetching employee:', error);
		return json({
			success: false,
			error: 'Failed to fetch employee'
		}, { status: 500 });
	}
};

// PATCH /api/employees/[id] - Update employee
export const PATCH: RequestHandler = async ({ params, request }) => {
	if (!db) {
		return json({ error: 'Database not configured' }, { status: 500 });
	}

	try {
		const body = await request.json();
		const updateData: any = {};

		// Only update provided fields
		const allowedFields = [
			'fullName', 'phone', 'role', 'department', 'position',
			'hireDate', 'hourlyRate', 'overtimeRate', 'maxHoursPerWeek',
			'minHoursPerWeek', 'skills', 'certifications', 'availability',
			'preferences', 'isActive'
		];

		allowedFields.forEach(field => {
			if (body[field] !== undefined) {
				updateData[field] = body[field];
			}
		});

		updateData.updatedAt = new Date();

		const [updatedEmployee] = await db
			.update(userTable)
			.set(updateData)
			.where(eq(userTable.id, params.id))
			.returning();

		if (!updatedEmployee) {
			return json({
				success: false,
				error: 'Employee not found'
			}, { status: 404 });
		}

		return json({
			success: true,
			data: updatedEmployee
		});
	} catch (error) {
		console.error('Error updating employee:', error);
		return json({
			success: false,
			error: 'Failed to update employee'
		}, { status: 500 });
	}
};

// DELETE /api/employees/[id] - Soft delete employee
export const DELETE: RequestHandler = async ({ params }) => {
	if (!db) {
		// Mock mode - simulate successful deletion
		return json({
			success: true,
			message: 'Employee deleted (demo mode - not persisted)'
		});
	}

	try {
		const [deletedEmployee] = await db
			.update(userTable)
			.set({ isActive: false, updatedAt: new Date() })
			.where(eq(userTable.id, params.id))
			.returning();

		if (!deletedEmployee) {
			return json({
				success: false,
				error: 'Employee not found'
			}, { status: 404 });
		}

		return json({
			success: true,
			data: deletedEmployee
		});
	} catch (error) {
		console.error('Error deleting employee:', error);
		return json({
			success: false,
			error: 'Failed to delete employee'
		}, { status: 500 });
	}
};
