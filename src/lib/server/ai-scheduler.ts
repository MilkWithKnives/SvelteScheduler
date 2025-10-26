// AI-Powered Scheduling Suggestions using Claude

import Anthropic from '@anthropic-ai/sdk';
import { env } from '$env/dynamic/private';
import type { SchedulingResult, SchedulingConflict } from './scheduling-engine';

export interface AISchedulingSuggestion {
	priority: 'high' | 'medium' | 'low';
	category: 'coverage' | 'cost' | 'fairness' | 'efficiency' | 'compliance';
	title: string;
	description: string;
	actionItems: string[];
	estimatedImpact: string;
}

export interface AIAnalysisResult {
	summary: string;
	suggestions: AISchedulingSuggestion[];
	insights: string[];
	riskScore: number; // 0-100, higher = more risk
}

export class AIScheduler {
	private anthropic: Anthropic | null = null;

	constructor() {
		if (env.ANTHROPIC_API_KEY && env.ANTHROPIC_API_KEY !== 'your-key-here') {
			this.anthropic = new Anthropic({
				apiKey: env.ANTHROPIC_API_KEY
			});
		}
	}

	/**
	 * Analyze schedule and provide AI-powered suggestions
	 */
	async analyzeSchedule(
		schedulingResult: SchedulingResult,
		employees: any[],
		templates: any[]
	): Promise<AIAnalysisResult> {
		// If no API key, return basic analysis
		if (!this.anthropic) {
			return this.getBasicAnalysis(schedulingResult);
		}

		try {
			const prompt = this.buildAnalysisPrompt(schedulingResult, employees, templates);

			const message = await this.anthropic.messages.create({
				model: 'claude-3-5-sonnet-20241022',
				max_tokens: 2000,
				messages: [{
					role: 'user',
					content: prompt
				}]
			});

			const responseText = message.content[0].type === 'text'
				? message.content[0].text
				: '';

			return this.parseAIResponse(responseText, schedulingResult);

		} catch (error) {
			console.error('AI analysis failed:', error);
			return this.getBasicAnalysis(schedulingResult);
		}
	}

	/**
	 * Build prompt for Claude
	 */
	private buildAnalysisPrompt(
		result: SchedulingResult,
		employees: any[],
		templates: any[]
	): string {
		const { assignments, conflicts, stats, suggestions } = result;

		return `You are an expert workforce scheduling consultant. Analyze this employee schedule and provide actionable recommendations.

## Schedule Data

**Statistics:**
- Total Shifts: ${stats.totalShifts}
- Assigned: ${stats.assignedShifts}
- Unassigned: ${stats.unassignedShifts}
- Total Hours: ${stats.totalHours.toFixed(1)}h
- Total Cost: $${stats.totalCost.toFixed(2)}
- Avg Hours/Employee: ${stats.averageHoursPerEmployee.toFixed(1)}h
- Coverage Score: ${stats.coverageScore.toFixed(1)}%

**Conflicts Detected:**
${conflicts.length > 0 ? conflicts.map(c => `- [${c.severity}] ${c.type}: ${c.message}`).join('\n') : 'None'}

**Initial Suggestions:**
${suggestions.join('\n')}

**Employee Summary:**
- Total Employees: ${employees.length}
- Departments: ${[...new Set(employees.map(e => e.department))].join(', ')}

**Shift Templates:**
${templates.map(t => `- ${t.name}: ${t.startTime}-${t.endTime} (${t.minEmployees}-${t.maxEmployees} staff)`).join('\n')}

## Your Task

Provide a comprehensive scheduling analysis with:

1. **Summary** (2-3 sentences): Overall assessment of the schedule quality
2. **Top 3-5 Actionable Suggestions**: Specific improvements categorized by priority
3. **Key Insights**: Patterns or trends you notice
4. **Risk Score** (0-100): Overall scheduling risk level

Format your response as JSON:
\`\`\`json
{
  "summary": "...",
  "suggestions": [
    {
      "priority": "high|medium|low",
      "category": "coverage|cost|fairness|efficiency|compliance",
      "title": "Brief title",
      "description": "Detailed description",
      "actionItems": ["Specific action 1", "Specific action 2"],
      "estimatedImpact": "Expected outcome"
    }
  ],
  "insights": ["Insight 1", "Insight 2"],
  "riskScore": 0-100
}
\`\`\``;
	}

	/**
	 * Parse Claude's JSON response
	 */
	private parseAIResponse(responseText: string, fallback: SchedulingResult): AIAnalysisResult {
		try {
			// Extract JSON from markdown code block if present
			const jsonMatch = responseText.match(/```json\n([\s\S]*?)\n```/);
			const jsonText = jsonMatch ? jsonMatch[1] : responseText;

			const parsed = JSON.parse(jsonText);

			return {
				summary: parsed.summary || 'Schedule analysis completed.',
				suggestions: parsed.suggestions || [],
				insights: parsed.insights || [],
				riskScore: parsed.riskScore || 50
			};

		} catch (error) {
			console.error('Failed to parse AI response:', error);
			return this.getBasicAnalysis(fallback);
		}
	}

	/**
	 * Fallback analysis when AI is not available
	 */
	private getBasicAnalysis(result: SchedulingResult): AIAnalysisResult {
		const { stats, conflicts } = result;

		const suggestions: AISchedulingSuggestion[] = [];

		// Coverage suggestions
		if (stats.coverageScore < 70) {
			suggestions.push({
				priority: 'high',
				category: 'coverage',
				title: 'Low Schedule Coverage',
				description: `Only ${stats.coverageScore.toFixed(0)}% of shifts are staffed. This could lead to operational issues.`,
				actionItems: [
					'Hire additional staff',
					'Reduce shift requirements',
					'Increase employee max hours'
				],
				estimatedImpact: 'Improve coverage by 20-30%'
			});
		}

		// Cost optimization
		if (stats.totalCost > 0) {
			suggestions.push({
				priority: 'medium',
				category: 'cost',
				title: 'Labor Cost Review',
				description: `Total labor cost is $${stats.totalCost.toFixed(2)} for ${stats.assignedShifts} shifts.`,
				actionItems: [
					'Review shift overlap periods',
					'Optimize high-cost time slots',
					'Consider cross-training to increase flexibility'
				],
				estimatedImpact: 'Potential 5-10% cost reduction'
			});
		}

		// Fairness check
		suggestions.push({
			priority: 'low',
			category: 'fairness',
			title: 'Hour Distribution',
			description: `Average ${stats.averageHoursPerEmployee.toFixed(1)} hours per employee. Ensure equitable distribution.`,
			actionItems: [
				'Monitor individual hour totals',
				'Balance preferred shifts',
				'Rotate premium time slots'
			],
			estimatedImpact: 'Improved employee satisfaction'
		});

		const riskScore = this.calculateRiskScore(stats, conflicts);

		return {
			summary: `Schedule has ${stats.coverageScore.toFixed(0)}% coverage with ${conflicts.length} conflicts. ${riskScore > 70 ? 'High risk - immediate action needed.' : riskScore > 40 ? 'Moderate risk - review recommended.' : 'Low risk - schedule looks good.'}`,
			suggestions,
			insights: [
				`${stats.assignedShifts} shifts assigned across ${stats.totalHours.toFixed(1)} total hours`,
				conflicts.length > 0 ? `${conflicts.filter(c => c.severity === 'high').length} high-priority conflicts` : 'No major conflicts detected',
				`Budget allocation: $${stats.totalCost.toFixed(2)}`
			],
			riskScore
		};
	}

	/**
	 * Calculate overall risk score
	 */
	private calculateRiskScore(stats: any, conflicts: SchedulingConflict[]): number {
		let risk = 0;

		// Coverage risk
		if (stats.coverageScore < 70) risk += 30;
		else if (stats.coverageScore < 85) risk += 15;

		// Conflict risk
		const highConflicts = conflicts.filter(c => c.severity === 'high').length;
		const mediumConflicts = conflicts.filter(c => c.severity === 'medium').length;
		risk += highConflicts * 15;
		risk += mediumConflicts * 5;

		// Unassigned shifts risk
		if (stats.unassignedShifts > stats.totalShifts * 0.2) risk += 20;

		return Math.min(100, risk);
	}
}
