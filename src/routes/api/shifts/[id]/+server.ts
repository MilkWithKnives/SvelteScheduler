import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { db } from '$lib/server/db';
import { shifts } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';

// GET /api/shifts/[id] - Get shift by ID
export const GET: RequestHandler = async ({ params }) => {
	if (!db) {
		return json({ error: 'Database not configured' }, { status: 500 });
	}

	try {
		const [shift] = await db
			.select()
			.from(shifts)
			.where(eq(shifts.id, params.id))
			.limit(1);

		if (!shift) {
			return json({
				success: false,
				error: 'Shift not found'
			}, { status: 404 });
		}

		return json({
			success: true,
			data: shift
		});
	} catch (error) {
		console.error('Error fetching shift:', error);
		return json({
			success: false,
			error: 'Failed to fetch shift'
		}, { status: 500 });
	}
};

// PATCH /api/shifts/[id] - Update shift
export const PATCH: RequestHandler = async ({ params, request }) => {
	if (!db) {
		// Mock mode - simulate successful update
		return json({
			success: true,
			message: 'Shift updated (demo mode - not persisted)'
		});
	}

	try {
		const body = await request.json();
		const updateData: any = {};

		// Calculate hours if times are updated
		if (body.startTime || body.endTime) {
			const calculateHours = (start: string, end: string, breakMins: number = 0) => {
				const [startH, startM] = start.split(':').map(Number);
				const [endH, endM] = end.split(':').map(Number);
				const startMinutes = startH * 60 + startM;
				const endMinutes = endH * 60 + endM;
				const totalMinutes = endMinutes - startMinutes - breakMins;
				return (totalMinutes / 60).toFixed(2);
			};

			// Get current shift to use existing times if not provided
			const [currentShift] = await db
				.select()
				.from(shifts)
				.where(eq(shifts.id, params.id))
				.limit(1);

			if (!currentShift) {
				return json({
					success: false,
					error: 'Shift not found'
				}, { status: 404 });
			}

			const startTime = body.startTime || currentShift.startTime;
			const endTime = body.endTime || currentShift.endTime;
			const breakMinutes = body.breakMinutes ?? currentShift.breakMinutes;

			updateData.totalHours = calculateHours(startTime, endTime, breakMinutes);

			if (body.hourlyRate || currentShift.hourlyRate) {
				const rate = body.hourlyRate || currentShift.hourlyRate;
				updateData.totalCost = (parseFloat(updateData.totalHours) * parseFloat(rate)).toFixed(2);
			}
		}

		// Only update provided fields
		const allowedFields = [
			'userId', 'date', 'startTime', 'endTime', 'breakMinutes',
			'status', 'hourlyRate', 'notes', 'templateId', 'locationId'
		];

		allowedFields.forEach(field => {
			if (body[field] !== undefined) {
				updateData[field] = body[field];
			}
		});

		updateData.updatedAt = new Date();

		const [updatedShift] = await db
			.update(shifts)
			.set(updateData)
			.where(eq(shifts.id, params.id))
			.returning();

		if (!updatedShift) {
			return json({
				success: false,
				error: 'Shift not found'
			}, { status: 404 });
		}

		return json({
			success: true,
			data: updatedShift
		});
	} catch (error) {
		console.error('Error updating shift:', error);
		return json({
			success: false,
			error: 'Failed to update shift'
		}, { status: 500 });
	}
};

// DELETE /api/shifts/[id] - Delete shift
export const DELETE: RequestHandler = async ({ params }) => {
	if (!db) {
		// Mock mode - simulate successful deletion
		return json({
			success: true,
			message: 'Shift deleted (demo mode - not persisted)'
		});
	}

	try {
		const [deletedShift] = await db
			.delete(shifts)
			.where(eq(shifts.id, params.id))
			.returning();

		if (!deletedShift) {
			return json({
				success: false,
				error: 'Shift not found'
			}, { status: 404 });
		}

		return json({
			success: true,
			data: deletedShift
		});
	} catch (error) {
		console.error('Error deleting shift:', error);
		return json({
			success: false,
			error: 'Failed to delete shift'
		}, { status: 500 });
	}
};
