import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { db } from '$lib/server/db';
import { schedules, shifts } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';

// GET /api/schedules/[id] - Get schedule with shifts
export const GET: RequestHandler = async ({ params }) => {
	if (!db) {
		return json({ error: 'Database not configured' }, { status: 500 });
	}

	try {
		const [schedule] = await db
			.select()
			.from(schedules)
			.where(eq(schedules.id, params.id))
			.limit(1);

		if (!schedule) {
			return json({
				success: false,
				error: 'Schedule not found'
			}, { status: 404 });
		}

		// Get all shifts for this schedule
		const scheduleShifts = await db
			.select()
			.from(shifts)
			.where(eq(shifts.scheduleId, params.id));

		return json({
			success: true,
			data: {
				...schedule,
				shifts: scheduleShifts
			}
		});
	} catch (error) {
		console.error('Error fetching schedule:', error);
		return json({
			success: false,
			error: 'Failed to fetch schedule'
		}, { status: 500 });
	}
};

// PATCH /api/schedules/[id] - Update schedule
export const PATCH: RequestHandler = async ({ params, request }) => {
	if (!db) {
		return json({ error: 'Database not configured' }, { status: 500 });
	}

	try {
		const body = await request.json();
		const updateData: any = {};

		const allowedFields = [
			'name', 'startDate', 'endDate', 'status', 'settings',
			'notes', 'totalHours', 'totalCost', 'coverageScore'
		];

		allowedFields.forEach(field => {
			if (body[field] !== undefined) {
				updateData[field] = body[field];
			}
		});

		updateData.updatedAt = new Date();

		const [updatedSchedule] = await db
			.update(schedules)
			.set(updateData)
			.where(eq(schedules.id, params.id))
			.returning();

		if (!updatedSchedule) {
			return json({
				success: false,
				error: 'Schedule not found'
			}, { status: 404 });
		}

		return json({
			success: true,
			data: updatedSchedule
		});
	} catch (error) {
		console.error('Error updating schedule:', error);
		return json({
			success: false,
			error: 'Failed to update schedule'
		}, { status: 500 });
	}
};

// DELETE /api/schedules/[id] - Delete schedule
export const DELETE: RequestHandler = async ({ params }) => {
	if (!db) {
		return json({ error: 'Database not configured' }, { status: 500 });
	}

	try {
		// TODO: Consider soft delete or cascade delete shifts
		const [deletedSchedule] = await db
			.delete(schedules)
			.where(eq(schedules.id, params.id))
			.returning();

		if (!deletedSchedule) {
			return json({
				success: false,
				error: 'Schedule not found'
			}, { status: 404 });
		}

		return json({
			success: true,
			data: deletedSchedule
		});
	} catch (error) {
		console.error('Error deleting schedule:', error);
		return json({
			success: false,
			error: 'Failed to delete schedule'
		}, { status: 500 });
	}
};
