// Smart Scheduling Algorithm Engine

export interface Employee {
	id: string;
	fullName: string;
	skills: string[];
	maxHoursPerWeek: number;
	minHoursPerWeek: number;
	hourlyRate: string;
	availability?: Record<string, boolean>;
}

export interface ShiftTemplate {
	id: string;
	name: string;
	startTime: string;
	endTime: string;
	breakMinutes: number;
	minEmployees: number;
	maxEmployees: number;
	requiredSkills: string[];
}

export interface ScheduleRequirement {
	date: string;
	templateId: string;
	template: ShiftTemplate;
}

export interface AssignedShift {
	date: string;
	templateId: string;
	userId: string;
	startTime: string;
	endTime: string;
	breakMinutes: number;
	totalHours: number;
	hourlyRate: string;
	score: number; // Assignment quality score
}

export interface SchedulingResult {
	assignments: AssignedShift[];
	conflicts: SchedulingConflict[];
	stats: SchedulingStats;
	suggestions: string[];
}

export interface SchedulingConflict {
	type: 'understaffed' | 'overstaffed' | 'skill_mismatch' | 'hour_limit' | 'double_booking';
	severity: 'high' | 'medium' | 'low';
	date: string;
	templateId?: string;
	userId?: string;
	message: string;
}

export interface SchedulingStats {
	totalShifts: number;
	assignedShifts: number;
	unassignedShifts: number;
	totalHours: number;
	totalCost: number;
	averageHoursPerEmployee: number;
	coverageScore: number; // 0-100
}

export class SchedulingEngine {
	private employees: Employee[];
	private employeeHours: Map<string, number> = new Map();
	private employeeShifts: Map<string, Set<string>> = new Map();

	constructor(employees: Employee[]) {
		this.employees = employees;
		this.employees.forEach(emp => {
			this.employeeHours.set(emp.id, 0);
			this.employeeShifts.set(emp.id, new Set());
		});
	}

	/**
	 * Main scheduling algorithm - assigns employees to shifts
	 */
	scheduleShifts(requirements: ScheduleRequirement[]): SchedulingResult {
		const assignments: AssignedShift[] = [];
		const conflicts: SchedulingConflict[] = [];

		// Sort requirements by date and priority
		const sortedRequirements = this.prioritizeRequirements(requirements);

		for (const req of sortedRequirements) {
			const shiftAssignments = this.assignShift(req);

			if (shiftAssignments.length === 0) {
				conflicts.push({
					type: 'understaffed',
					severity: 'high',
					date: req.date,
					templateId: req.templateId,
					message: `No employees available for ${req.template.name} on ${req.date}`
				});
			} else if (shiftAssignments.length < req.template.minEmployees) {
				conflicts.push({
					type: 'understaffed',
					severity: 'medium',
					date: req.date,
					templateId: req.templateId,
					message: `Only ${shiftAssignments.length}/${req.template.minEmployees} employees assigned for ${req.template.name}`
				});
			}

			assignments.push(...shiftAssignments);
		}

		// Detect conflicts
		const additionalConflicts = this.detectConflicts(assignments);
		conflicts.push(...additionalConflicts);

		// Calculate statistics
		const stats = this.calculateStats(assignments, requirements.length);

		// Generate suggestions
		const suggestions = this.generateSuggestions(assignments, conflicts, stats);

		return { assignments, conflicts, stats, suggestions };
	}

	/**
	 * Assign employees to a specific shift
	 */
	private assignShift(requirement: ScheduleRequirement): AssignedShift[] {
		const { date, template } = requirement;
		const assignments: AssignedShift[] = [];

		// Find eligible employees
		const eligibleEmployees = this.findEligibleEmployees(date, template);

		// Score and rank employees
		const rankedEmployees = eligibleEmployees
			.map(emp => ({
				employee: emp,
				score: this.scoreEmployee(emp, template, date)
			}))
			.sort((a, b) => b.score - a.score);

		// Assign up to maxEmployees
		const targetCount = Math.min(template.maxEmployees, rankedEmployees.length);

		for (let i = 0; i < targetCount && i < rankedEmployees.length; i++) {
			const { employee, score } = rankedEmployees[i];

			// Check if assigning would exceed max hours
			const shiftHours = this.calculateShiftHours(template);
			const currentHours = this.employeeHours.get(employee.id) || 0;

			if (currentHours + shiftHours <= employee.maxHoursPerWeek) {
				const assignment: AssignedShift = {
					date,
					templateId: requirement.templateId,
					userId: employee.id,
					startTime: template.startTime,
					endTime: template.endTime,
					breakMinutes: template.breakMinutes,
					totalHours: shiftHours,
					hourlyRate: employee.hourlyRate,
					score
				};

				assignments.push(assignment);

				// Update tracking
				this.employeeHours.set(employee.id, currentHours + shiftHours);
				this.employeeShifts.get(employee.id)?.add(`${date}-${requirement.templateId}`);
			}
		}

		return assignments;
	}

	/**
	 * Find employees eligible for a shift
	 */
	private findEligibleEmployees(date: string, template: ShiftTemplate): Employee[] {
		return this.employees.filter(emp => {
			// Check if already assigned to this shift
			const shiftKey = `${date}-${template.id}`;
			if (this.employeeShifts.get(emp.id)?.has(shiftKey)) {
				return false;
			}

			// Check availability (if defined)
			const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
			if (emp.availability && emp.availability[dayOfWeek] === false) {
				return false;
			}

			// Check skills
			if (template.requiredSkills.length > 0) {
				const hasRequiredSkills = template.requiredSkills.every(skill =>
					emp.skills.includes(skill)
				);
				if (!hasRequiredSkills) return false;
			}

			return true;
		});
	}

	/**
	 * Score an employee for a shift (higher is better)
	 */
	private scoreEmployee(employee: Employee, template: ShiftTemplate, date: string): number {
		let score = 100;

		// Prefer employees closer to min hours
		const currentHours = this.employeeHours.get(employee.id) || 0;
		if (currentHours < employee.minHoursPerWeek) {
			score += 50; // Prioritize employees under min hours
		}

		// Prefer employees with exact skill match
		const skillMatchRatio = template.requiredSkills.length > 0
			? template.requiredSkills.filter(s => employee.skills.includes(s)).length / template.requiredSkills.length
			: 1;
		score += skillMatchRatio * 30;

		// Prefer employees with more availability
		score += (employee.maxHoursPerWeek - currentHours) / employee.maxHoursPerWeek * 20;

		return score;
	}

	/**
	 * Prioritize shift requirements
	 */
	private prioritizeRequirements(requirements: ScheduleRequirement[]): ScheduleRequirement[] {
		return requirements.sort((a, b) => {
			// Prioritize shifts with skill requirements
			const aSkillCount = a.template.requiredSkills.length;
			const bSkillCount = b.template.requiredSkills.length;
			if (aSkillCount !== bSkillCount) return bSkillCount - aSkillCount;

			// Then by date
			return a.date.localeCompare(b.date);
		});
	}

	/**
	 * Detect scheduling conflicts
	 */
	private detectConflicts(assignments: AssignedShift[]): SchedulingConflict[] {
		const conflicts: SchedulingConflict[] = [];

		// Check for employees exceeding max hours
		this.employeeHours.forEach((hours, userId) => {
			const employee = this.employees.find(e => e.id === userId);
			if (employee && hours > employee.maxHoursPerWeek) {
				conflicts.push({
					type: 'hour_limit',
					severity: 'high',
					date: '',
					userId,
					message: `${employee.fullName} scheduled for ${hours}h (max: ${employee.maxHoursPerWeek}h)`
				});
			}
		});

		return conflicts;
	}

	/**
	 * Calculate scheduling statistics
	 */
	private calculateStats(assignments: AssignedShift[], totalRequirements: number): SchedulingStats {
		const totalHours = assignments.reduce((sum, a) => sum + a.totalHours, 0);
		const totalCost = assignments.reduce((sum, a) =>
			sum + (a.totalHours * parseFloat(a.hourlyRate)), 0
		);

		const employeesWithShifts = new Set(assignments.map(a => a.userId)).size;
		const averageHours = employeesWithShifts > 0 ? totalHours / employeesWithShifts : 0;

		const coverageScore = totalRequirements > 0
			? Math.min(100, (assignments.length / totalRequirements) * 100)
			: 0;

		return {
			totalShifts: totalRequirements,
			assignedShifts: assignments.length,
			unassignedShifts: totalRequirements - assignments.length,
			totalHours,
			totalCost,
			averageHoursPerEmployee: averageHours,
			coverageScore
		};
	}

	/**
	 * Generate scheduling suggestions
	 */
	private generateSuggestions(
		assignments: AssignedShift[],
		conflicts: SchedulingConflict[],
		stats: SchedulingStats
	): string[] {
		const suggestions: string[] = [];

		// Coverage suggestions
		if (stats.coverageScore < 80) {
			suggestions.push(`Low coverage (${stats.coverageScore.toFixed(0)}%). Consider hiring more staff or reducing shift requirements.`);
		}

		// Hour distribution suggestions
		const hoursDistribution = Array.from(this.employeeHours.values());
		const maxHours = Math.max(...hoursDistribution);
		const minHours = Math.min(...hoursDistribution);
		if (maxHours - minHours > 15) {
			suggestions.push(`Uneven hour distribution. Range: ${minHours.toFixed(1)}h - ${maxHours.toFixed(1)}h. Consider balancing workload.`);
		}

		// Conflict-based suggestions
		const highSeverityConflicts = conflicts.filter(c => c.severity === 'high');
		if (highSeverityConflicts.length > 0) {
			suggestions.push(`${highSeverityConflicts.length} critical scheduling conflicts detected. Review and resolve immediately.`);
		}

		// Budget suggestions
		if (stats.totalCost > 0) {
			const avgCostPerShift = stats.totalCost / stats.assignedShifts;
			suggestions.push(`Average cost per shift: $${avgCostPerShift.toFixed(2)}. Total budget: $${stats.totalCost.toFixed(2)}`);
		}

		return suggestions;
	}

	/**
	 * Calculate hours for a shift
	 */
	private calculateShiftHours(template: ShiftTemplate): number {
		const [startH, startM] = template.startTime.split(':').map(Number);
		const [endH, endM] = template.endTime.split(':').map(Number);
		let startMinutes = startH * 60 + startM;
		let endMinutes = endH * 60 + endM;

		// Handle overnight shifts
		if (endMinutes < startMinutes) {
			endMinutes += 24 * 60;
		}

		const totalMinutes = endMinutes - startMinutes - template.breakMinutes;
		return totalMinutes / 60;
	}
}
