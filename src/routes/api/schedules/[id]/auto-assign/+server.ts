import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { db } from '$lib/server/db';
import { schedules, shifts as shiftsTable, shiftTemplates, user as userTable } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { SchedulingEngine } from '$lib/server/scheduling-engine';
import { AIScheduler } from '$lib/server/ai-scheduler';
import { mockEmployees, mockTemplates, mockSchedules } from '$lib/mock-data';

export const POST: RequestHandler = async ({ params, request }) => {
	try {
		const { scheduleId } = params;
		const body = await request.json();
		const { requirements } = body; // Array of { date, templateId }

		let employees: any[];
		let templates: any[];
		let schedule: any;

		if (!db) {
			// Use mock data
			employees = mockEmployees;
			templates = mockTemplates;
			schedule = mockSchedules[0];
		} else {
			// Fetch from database
			const [scheduleData] = await db
				.select()
				.from(schedules)
				.where(eq(schedules.id, scheduleId))
				.limit(1);

			if (!scheduleData) {
				return json({ error: 'Schedule not found' }, { status: 404 });
			}

			schedule = scheduleData;

			// Get employees and templates
			employees = await db
				.select()
				.from(userTable)
				.where(eq(userTable.organizationId, schedule.organizationId));

			templates = await db
				.select()
				.from(shiftTemplates)
				.where(eq(shiftTemplates.organizationId, schedule.organizationId));
		}

		// Map requirements to include full template data
		const enrichedRequirements = requirements.map((req: any) => {
			const template = templates.find(t => t.id === req.templateId);
			return {
				...req,
				template
			};
		}).filter((req: any) => req.template); // Filter out invalid templates

		// Run scheduling algorithm
		const engine = new SchedulingEngine(employees);
		const schedulingResult = engine.scheduleShifts(enrichedRequirements);

		// Run AI analysis
		const aiScheduler = new AIScheduler();
		const aiAnalysis = await aiScheduler.analyzeSchedule(
			schedulingResult,
			employees,
			templates
		);

		// If using real database, save the assignments
		if (db) {
			// TODO: Insert shifts into database
			// for (const assignment of schedulingResult.assignments) {
			//   await db.insert(shiftsTable).values({ ... });
			// }
		}

		return json({
			success: true,
			data: {
				...schedulingResult,
				aiAnalysis
			}
		});

	} catch (error) {
		console.error('Auto-assign error:', error);
		return json({
			success: false,
			error: 'Failed to auto-assign shifts'
		}, { status: 500 });
	}
};
