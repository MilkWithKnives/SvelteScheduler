import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { db } from '$lib/server/db';
import { shiftTemplates } from '$lib/server/db/schema';
import { eq, and, desc } from 'drizzle-orm';
import { mockTemplates } from '$lib/mock-data';

// GET /api/shift-templates - List all shift templates
export const GET: RequestHandler = async ({ url }) => {
	if (!db) {
		// Return mock data for demo
		return json({ success: true, data: mockTemplates });
	}

	try {
		const organizationId = url.searchParams.get('organizationId');

		if (!organizationId) {
			return json({ error: 'organizationId required' }, { status: 400 });
		}

		const templates = await db
			.select()
			.from(shiftTemplates)
			.where(and(
				eq(shiftTemplates.organizationId, organizationId),
				eq(shiftTemplates.isActive, true)
			))
			.orderBy(desc(shiftTemplates.createdAt));

		return json({
			success: true,
			data: templates
		});
	} catch (error) {
		console.error('Error fetching shift templates:', error);
		return json({
			success: false,
			error: 'Failed to fetch shift templates'
		}, { status: 500 });
	}
};

// POST /api/shift-templates - Create new shift template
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
			code,
			description,
			startTime,
			endTime,
			breakMinutes,
			minEmployees,
			maxEmployees,
			requiredSkills,
			requiredCertifications,
			color,
			icon
		} = body;

		const [newTemplate] = await db
			.insert(shiftTemplates)
			.values({
				organizationId,
				locationId,
				name,
				code,
				description,
				startTime,
				endTime,
				breakMinutes: breakMinutes || 0,
				minEmployees: minEmployees || 1,
				maxEmployees: maxEmployees || 10,
				requiredSkills: requiredSkills || [],
				requiredCertifications: requiredCertifications || [],
				color: color || '#3b82f6',
				icon,
				isActive: true
			})
			.returning();

		return json({
			success: true,
			data: newTemplate
		}, { status: 201 });
	} catch (error) {
		console.error('Error creating shift template:', error);
		return json({
			success: false,
			error: 'Failed to create shift template'
		}, { status: 500 });
	}
};
