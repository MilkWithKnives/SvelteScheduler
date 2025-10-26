import {
	pgTable,
	serial,
	integer,
	text,
	timestamp,
	varchar,
	boolean,
	date,
	time,
	numeric,
	jsonb,
	pgEnum,
	uuid,
	index
} from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

// Enums
export const userRoleEnum = pgEnum('user_role', [
	'super_admin',
	'owner',
	'admin',
	'manager',
	'employee'
]);

export const scheduleStatusEnum = pgEnum('schedule_status', [
	'draft',
	'published',
	'in_progress',
	'completed',
	'cancelled'
]);

export const shiftStatusEnum = pgEnum('shift_status', [
	'draft',
	'published',
	'in_progress',
	'completed',
	'cancelled'
]);

export const requestStatusEnum = pgEnum('request_status', [
	'pending',
	'approved',
	'rejected'
]);

export const timeOffTypeEnum = pgEnum('time_off_type', [
	'vacation',
	'sick',
	'personal'
]);

// Organizations (multi-tenant root)
export const organizations = pgTable('organizations', {
	id: uuid('id').primaryKey().defaultRandom(),
	name: varchar('name', { length: 255 }).notNull(),
	slug: varchar('slug', { length: 255 }).notNull().unique(),
	settings: jsonb('settings').default({}),
	timezone: varchar('timezone', { length: 100 }).default('America/New_York'),
	createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
	updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull()
});

// Users (employees and staff)
export const user = pgTable('user', {
	id: text('id').primaryKey(),
	organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
	email: varchar('email', { length: 255 }).notNull().unique(),
	username: text('username').notNull().unique(),
	passwordHash: text('password_hash').notNull(),
	fullName: varchar('full_name', { length: 255 }).notNull(),
	phone: varchar('phone', { length: 20 }),
	role: userRoleEnum('role').default('employee').notNull(),

	// Employee-specific fields
	employeeId: varchar('employee_id', { length: 50 }),
	department: varchar('department', { length: 100 }),
	position: varchar('position', { length: 100 }),
	hireDate: date('hire_date'),
	hourlyRate: numeric('hourly_rate', { precision: 10, scale: 2 }),
	overtimeRate: numeric('overtime_rate', { precision: 10, scale: 2 }),
	maxHoursPerWeek: integer('max_hours_per_week').default(40),
	minHoursPerWeek: integer('min_hours_per_week').default(0),

	// Skills and certifications
	skills: jsonb('skills').default([]),
	certifications: jsonb('certifications').default([]),
	availability: jsonb('availability').default({}),
	preferences: jsonb('preferences').default({}),

	isActive: boolean('is_active').default(true),
	createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
	updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
	orgIdx: index('user_org_idx').on(table.organizationId),
	emailIdx: index('user_email_idx').on(table.email)
}));

export const session = pgTable('session', {
	id: text('id').primaryKey(),
	userId: text('user_id')
		.notNull()
		.references(() => user.id),
	expiresAt: timestamp('expires_at', { withTimezone: true, mode: 'date' }).notNull()
});

// Locations (multi-location support)
export const locations = pgTable('locations', {
	id: uuid('id').primaryKey().defaultRandom(),
	organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
	name: varchar('name', { length: 255 }).notNull(),
	code: varchar('code', { length: 50 }),
	address: text('address'),
	city: varchar('city', { length: 100 }),
	state: varchar('state', { length: 50 }),
	postalCode: varchar('postal_code', { length: 20 }),
	timezone: varchar('timezone', { length: 100 }).default('America/New_York'),
	settings: jsonb('settings').default({}),
	isActive: boolean('is_active').default(true),
	createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
	updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
	orgIdx: index('location_org_idx').on(table.organizationId)
}));

// Shift Templates (reusable shift patterns)
export const shiftTemplates = pgTable('shift_templates', {
	id: uuid('id').primaryKey().defaultRandom(),
	organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
	locationId: uuid('location_id').references(() => locations.id),
	name: varchar('name', { length: 255 }).notNull(),
	code: varchar('code', { length: 50 }),
	description: text('description'),
	startTime: time('start_time').notNull(),
	endTime: time('end_time').notNull(),
	breakMinutes: integer('break_minutes').default(0),
	minEmployees: integer('min_employees').default(1),
	maxEmployees: integer('max_employees').default(10),
	requiredSkills: jsonb('required_skills').default([]),
	requiredCertifications: jsonb('required_certifications').default([]),
	color: varchar('color', { length: 20 }).default('#3b82f6'),
	icon: varchar('icon', { length: 50 }),
	isActive: boolean('is_active').default(true),
	createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
	updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
	orgIdx: index('shift_template_org_idx').on(table.organizationId)
}));

// Schedules (period schedules)
export const schedules = pgTable('schedules', {
	id: uuid('id').primaryKey().defaultRandom(),
	organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
	locationId: uuid('location_id').references(() => locations.id),
	name: varchar('name', { length: 255 }).notNull(),
	startDate: date('start_date').notNull(),
	endDate: date('end_date').notNull(),
	status: scheduleStatusEnum('status').default('draft').notNull(),
	totalHours: numeric('total_hours', { precision: 10, scale: 2 }).default('0'),
	totalCost: numeric('total_cost', { precision: 10, scale: 2 }).default('0'),
	coverageScore: numeric('coverage_score', { precision: 5, scale: 2 }).default('0'),
	settings: jsonb('settings').default({}),
	notes: text('notes'),
	publishedAt: timestamp('published_at', { withTimezone: true }),
	publishedBy: text('published_by').references(() => user.id),
	createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
	updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
	orgIdx: index('schedule_org_idx').on(table.organizationId),
	dateIdx: index('schedule_date_idx').on(table.startDate, table.endDate)
}));

// Shifts (individual shift assignments)
export const shifts = pgTable('shifts', {
	id: uuid('id').primaryKey().defaultRandom(),
	organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
	scheduleId: uuid('schedule_id').references(() => schedules.id),
	locationId: uuid('location_id').references(() => locations.id),
	templateId: uuid('template_id').references(() => shiftTemplates.id),
	userId: text('user_id').references(() => user.id),
	date: date('date').notNull(),
	startTime: time('start_time').notNull(),
	endTime: time('end_time').notNull(),
	breakMinutes: integer('break_minutes').default(0),
	actualStartTime: timestamp('actual_start_time', { withTimezone: true }),
	actualEndTime: timestamp('actual_end_time', { withTimezone: true }),
	status: shiftStatusEnum('status').default('draft').notNull(),
	hourlyRate: numeric('hourly_rate', { precision: 10, scale: 2 }),
	totalHours: numeric('total_hours', { precision: 5, scale: 2 }),
	totalCost: numeric('total_cost', { precision: 10, scale: 2 }),
	notes: text('notes'),
	managerNotes: text('manager_notes'),
	createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
	updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
	orgIdx: index('shift_org_idx').on(table.organizationId),
	scheduleIdx: index('shift_schedule_idx').on(table.scheduleId),
	userIdx: index('shift_user_idx').on(table.userId),
	dateIdx: index('shift_date_idx').on(table.date)
}));

// Time Off Requests
export const timeOffRequests = pgTable('time_off_requests', {
	id: uuid('id').primaryKey().defaultRandom(),
	organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
	userId: text('user_id').references(() => user.id).notNull(),
	type: timeOffTypeEnum('type').notNull(),
	startDate: date('start_date').notNull(),
	endDate: date('end_date').notNull(),
	reason: text('reason'),
	status: requestStatusEnum('status').default('pending').notNull(),
	approvedBy: text('approved_by').references(() => user.id),
	approvedAt: timestamp('approved_at', { withTimezone: true }),
	rejectionReason: text('rejection_reason'),
	createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
	updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
	orgIdx: index('time_off_org_idx').on(table.organizationId),
	userIdx: index('time_off_user_idx').on(table.userId)
}));

// Shift Swap Requests
export const shiftSwapRequests = pgTable('shift_swap_requests', {
	id: uuid('id').primaryKey().defaultRandom(),
	organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
	originalShiftId: uuid('original_shift_id').references(() => shifts.id).notNull(),
	originalUserId: text('original_user_id').references(() => user.id).notNull(),
	targetShiftId: uuid('target_shift_id').references(() => shifts.id),
	targetUserId: text('target_user_id').references(() => user.id),
	reason: text('reason'),
	status: requestStatusEnum('status').default('pending').notNull(),
	approvedBy: text('approved_by').references(() => user.id),
	approvedAt: timestamp('approved_at', { withTimezone: true }),
	rejectionReason: text('rejection_reason'),
	createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
	updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
	orgIdx: index('swap_org_idx').on(table.organizationId)
}));

// Export types
export type Session = typeof session.$inferSelect;
export type User = typeof user.$inferSelect;
export type Organization = typeof organizations.$inferSelect;
export type Location = typeof locations.$inferSelect;
export type ShiftTemplate = typeof shiftTemplates.$inferSelect;
export type Schedule = typeof schedules.$inferSelect;
export type Shift = typeof shifts.$inferSelect;
export type TimeOffRequest = typeof timeOffRequests.$inferSelect;
export type ShiftSwapRequest = typeof shiftSwapRequests.$inferSelect;
