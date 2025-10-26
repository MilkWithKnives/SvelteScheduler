import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { db } from '$lib/server/db';
import { schedules, shifts } from '$lib/server/db/schema';
import { eq, and, desc, sql } from 'drizzle-orm';
import { mockSchedules } from '$lib/mock-data';

// GET /api/schedules - List all schedules
export const GET: RequestHandler = async ({ url }) => {
	if (!db) {
		// Return mock data for demo
		return json({ success: true, data: mockSchedules });
	}

	try {
		const organizationId = url.searchParams.get('organizationId');
		const locationId = url.searchParams.get('locationId');

		if (!organizationId) {
			return json({ error: 'organizationId required' }, { status: 400 });
		}

		let query = db
			.select()
			.from(schedules)
			.where(eq(schedules.organizationId, organizationId))
			.$dynamic();

		if (locationId) {
			query = query.where(eq(schedules.locationId, locationId));
		}

		const allSchedules = await query.orderBy(desc(schedules.createdAt));

		return json({
			success: true,
			data: allSchedules
		});
	} catch (error) {
		console.error('Error fetching schedules:', error);
		return json({
			success: false,
			error: 'Failed to fetch schedules'
		}, { status: 500 });
	}
};

// POST /api/schedules - Create new schedule
export const POST: RequestHandler = async ({ request }) => {
	if (!db) {
		return json({ error: 'Database not configured' }, { status: 500 });
	}

	try {
		const body = await request.json();
		const {
			organizationId,
			locationId,
			name,
			startDate,
			endDate,
			status,
			settings,
			notes
		} = body;

		const [newSchedule] = await db
			.insert(schedules)
			.values({
				organizationId,
				locationId,
				name,
				startDate,
				endDate,
				status: status || 'draft',
				settings: settings || {},
				notes,
				totalHours: '0',
				totalCost: '0',
				coverageScore: '0'
			})
			.returning();

		return json({
			success: true,
			data: newSchedule
		}, { status: 201 });
	} catch (error) {
		console.error('Error creating schedule:', error);
		return json({
			success: false,
			error: 'Failed to create schedule'
		}, { status: 500 });
	}
};
