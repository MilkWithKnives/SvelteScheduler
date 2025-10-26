import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { db } from '$lib/server/db';
import { shifts } from '$lib/server/db/schema';
import { eq, and, desc, gte, lte } from 'drizzle-orm';
import { mockShifts } from '$lib/mock-data';

// GET /api/shifts - List shifts
export const GET: RequestHandler = async ({ url }) => {
	if (!db) {
		// Return mock data for demo
		return json({ success: true, data: mockShifts });
	}

	try {
		const organizationId = url.searchParams.get('organizationId');
		const scheduleId = url.searchParams.get('scheduleId');
		const userId = url.searchParams.get('userId');
		const startDate = url.searchParams.get('startDate');
		const endDate = url.searchParams.get('endDate');

		if (!organizationId) {
			return json({ error: 'organizationId required' }, { status: 400 });
		}

		let conditions: any[] = [eq(shifts.organizationId, organizationId)];

		if (scheduleId) conditions.push(eq(shifts.scheduleId, scheduleId));
		if (userId) conditions.push(eq(shifts.userId, userId));
		if (startDate) conditions.push(gte(shifts.date, startDate));
		if (endDate) conditions.push(lte(shifts.date, endDate));

		const allShifts = await db
			.select()
			.from(shifts)
			.where(and(...conditions))
			.orderBy(desc(shifts.date));

		return json({
			success: true,
			data: allShifts
		});
	} catch (error) {
		console.error('Error fetching shifts:', error);
		return json({
			success: false,
			error: 'Failed to fetch shifts'
		}, { status: 500 });
	}
};

// POST /api/shifts - Create new shift
export const POST: RequestHandler = async ({ request }) => {
	if (!db) {
		// Mock mode - simulate successful creation
		const body = await request.json();

		// Calculate hours even in mock mode
		const calculateHours = (start: string, end: string, breakMins: number = 0) => {
			const [startH, startM] = start.split(':').map(Number);
			const [endH, endM] = end.split(':').map(Number);
			const startMinutes = startH * 60 + startM;
			const endMinutes = endH * 60 + endM;
			const totalMinutes = endMinutes - startMinutes - breakMins;
			return (totalMinutes / 60).toFixed(2);
		};

		const totalHours = calculateHours(body.startTime, body.endTime, body.breakMinutes || 0);
		const totalCost = body.hourlyRate ? (parseFloat(totalHours) * parseFloat(body.hourlyRate)).toFixed(2) : '0';

		return json({
			success: true,
			data: {
				id: `shift-${Date.now()}`,
				...body,
				totalHours,
				totalCost,
				status: 'draft',
				createdAt: new Date(),
				updatedAt: new Date()
			},
			message: 'Shift created (demo mode - not persisted)'
		}, { status: 201 });
	}

	try {
		const body = await request.json();
		const {
			organizationId,
			scheduleId,
			locationId,
			templateId,
			userId,
			date,
			startTime,
			endTime,
			breakMinutes,
			hourlyRate,
			notes
		} = body;

		// Calculate total hours
		const calculateHours = (start: string, end: string, breakMins: number = 0) => {
			const [startH, startM] = start.split(':').map(Number);
			const [endH, endM] = end.split(':').map(Number);
			const startMinutes = startH * 60 + startM;
			const endMinutes = endH * 60 + endM;
			const totalMinutes = endMinutes - startMinutes - breakMins;
			return (totalMinutes / 60).toFixed(2);
		};

		const totalHours = calculateHours(startTime, endTime, breakMinutes || 0);
		const totalCost = hourlyRate ? (parseFloat(totalHours) * parseFloat(hourlyRate)).toFixed(2) : '0';

		const [newShift] = await db
			.insert(shifts)
			.values({
				organizationId,
				scheduleId,
				locationId,
				templateId,
				userId,
				date,
				startTime,
				endTime,
				breakMinutes: breakMinutes || 0,
				status: 'draft',
				hourlyRate,
				totalHours,
				totalCost,
				notes
			})
			.returning();

		return json({
			success: true,
			data: newShift
		}, { status: 201 });
	} catch (error) {
		console.error('Error creating shift:', error);
		return json({
			success: false,
			error: 'Failed to create shift'
		}, { status: 500 });
	}
};
