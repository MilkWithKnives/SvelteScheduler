<script lang="ts">
	import { onMount } from 'svelte';
	import { fade, fly } from 'svelte/transition';
	import Navigation from '$lib/components/Navigation.svelte';

	// Svelte 5 runes for reactive state
	let stats = $state({
		totalEmployees: 0,
		activeSchedules: 0,
		totalShiftTemplates: 0,
		weeklyHours: 0
	});

	let recentSchedules = $state<any[]>([]);
	let upcomingShifts = $state<any[]>([]);
	let isLoading = $state(true);
	let error = $state<string | null>(null);

	// Derived state using $derived
	const hasData = $derived(recentSchedules.length > 0 || upcomingShifts.length > 0);
	const formattedWeeklyHours = $derived(stats.weeklyHours.toFixed(1));

	// Mock organizationId - in production this would come from auth
	const organizationId = 'org-demo-123';

	async function loadDashboardData() {
		isLoading = true;
		error = null;

		try {
			const [schedulesRes, shiftsRes, templatesRes] = await Promise.all([
				fetch(`/api/schedules?organizationId=${organizationId}`),
				fetch(`/api/shifts?organizationId=${organizationId}`),
				fetch(`/api/shift-templates?organizationId=${organizationId}`)
			]);

			if (schedulesRes.ok) {
				const data = await schedulesRes.json();
				recentSchedules = data.data?.slice(0, 5) || [];
				stats.activeSchedules = data.data?.filter((s: any) => s.status === 'published').length || 0;
			}

			if (shiftsRes.ok) {
				const data = await shiftsRes.json();
				upcomingShifts = data.data?.slice(0, 5) || [];
				stats.weeklyHours = data.data?.reduce((sum: number, shift: any) =>
					sum + (parseFloat(shift.totalHours) || 0), 0) || 0;
			}

			if (templatesRes.ok) {
				const data = await templatesRes.json();
				stats.totalShiftTemplates = data.data?.length || 0;
			}

			// Mock employee count - would fetch from /api/employees in production
			stats.totalEmployees = 24;

		} catch (err) {
			error = 'Failed to load dashboard data. Please try again.';
			console.error('Dashboard error:', err);
		} finally {
			isLoading = false;
		}
	}

	onMount(() => {
		loadDashboardData();
	});

	function getStatusColor(status: string): string {
		const colors: Record<string, string> = {
			draft: 'bg-blue-100 text-blue-800 border-blue-200',
			published: 'bg-green-100 text-green-800 border-green-200',
			in_progress: 'bg-yellow-100 text-yellow-800 border-yellow-200',
			completed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
			cancelled: 'bg-red-100 text-red-800 border-red-200'
		};
		return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
	}

	function formatDate(dateStr: string): string {
		if (!dateStr) return 'N/A';
		const date = new Date(dateStr);
		return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
	}
</script>

<Navigation />
<div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
	<div class="max-w-7xl mx-auto space-y-8">
		<!-- Header -->
		<div in:fly={{ y: -20, duration: 500 }}>
			<h1 class="text-4xl font-bold text-gray-900 mb-2">
				Dashboard
			</h1>
			<p class="text-gray-600">
				Welcome back! Here's what's happening with your team today.
			</p>
		</div>

		{#if error && !isLoading}
			<div
				class="bg-red-50 border border-red-200 rounded-xl p-6 text-center"
				in:fade
			>
				<svg class="w-12 h-12 mx-auto text-red-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
				</svg>
				<h3 class="text-xl font-medium text-red-900 mb-2">Error Loading Data</h3>
				<p class="text-red-700 mb-4">{error}</p>
				<button
					onclick={() => loadDashboardData()}
					class="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
				>
					Try Again
				</button>
			</div>
		{/if}

		<!-- Stats Grid -->
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
			{#each [
				{ label: 'Total Employees', value: stats.totalEmployees, icon: '👥', color: 'blue' },
				{ label: 'Active Schedules', value: stats.activeSchedules, icon: '📅', color: 'green' },
				{ label: 'Shift Templates', value: stats.totalShiftTemplates, icon: '📋', color: 'purple' },
				{ label: 'Weekly Hours', value: formattedWeeklyHours, icon: '⏰', color: 'orange' }
			] as stat, i}
				<div
					class="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300"
					in:fly={{ y: 20, delay: i * 100, duration: 500 }}
				>
					<div class="flex items-center justify-between mb-4">
						<span class="text-3xl">{stat.icon}</span>
						<div class="text-right">
							<p class="text-sm text-gray-600">{stat.label}</p>
							<p class="text-3xl font-bold text-gray-900 mt-1">
								{isLoading ? '...' : stat.value}
							</p>
						</div>
					</div>
					<div class="h-1 bg-gradient-to-r from-{stat.color}-400 to-{stat.color}-600 rounded-full"></div>
				</div>
			{/each}
		</div>

		<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
			<!-- Recent Schedules -->
			<div
				class="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20"
				in:fly={{ x: -20, delay: 400, duration: 500 }}
			>
				<h2 class="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
					<span>📆</span>
					Recent Schedules
				</h2>

				{#if isLoading}
					<div class="text-center py-8">
						<div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
						<p class="text-gray-500 mt-3">Loading schedules...</p>
					</div>
				{:else if recentSchedules.length === 0}
					<div class="text-center py-8">
						<p class="text-gray-500">No schedules found</p>
						<a href="/scheduling" class="text-blue-600 hover:underline mt-2 inline-block">
							Create your first schedule
						</a>
					</div>
				{:else}
					<div class="space-y-3">
						{#each recentSchedules as schedule}
							<div class="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
								<div class="flex items-center justify-between">
									<div>
										<h3 class="font-semibold text-gray-900">{schedule.name}</h3>
										<p class="text-sm text-gray-600">
											{formatDate(schedule.startDate)} - {formatDate(schedule.endDate)}
										</p>
									</div>
									<span class="px-3 py-1 rounded-full text-xs font-medium {getStatusColor(schedule.status)}">
										{schedule.status}
									</span>
								</div>
							</div>
						{/each}
					</div>
				{/if}
			</div>

			<!-- Upcoming Shifts -->
			<div
				class="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20"
				in:fly={{ x: 20, delay: 400, duration: 500 }}
			>
				<h2 class="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
					<span>⏰</span>
					Upcoming Shifts
				</h2>

				{#if isLoading}
					<div class="text-center py-8">
						<div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
						<p class="text-gray-500 mt-3">Loading shifts...</p>
					</div>
				{:else if upcomingShifts.length === 0}
					<div class="text-center py-8">
						<p class="text-gray-500">No upcoming shifts</p>
					</div>
				{:else}
					<div class="space-y-3">
						{#each upcomingShifts as shift}
							<div class="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
								<div class="flex items-center justify-between">
									<div>
										<h3 class="font-semibold text-gray-900">
											{formatDate(shift.date)}
										</h3>
										<p class="text-sm text-gray-600">
											{shift.startTime} - {shift.endTime} ({shift.totalHours}h)
										</p>
									</div>
									<span class="px-3 py-1 rounded-full text-xs font-medium {getStatusColor(shift.status)}">
										{shift.status}
									</span>
								</div>
							</div>
						{/each}
					</div>
				{/if}
			</div>
		</div>

		<!-- Quick Actions -->
		<div class="grid grid-cols-1 md:grid-cols-3 gap-4" in:fly={{ y: 20, delay: 600, duration: 500 }}>
			<a
				href="/scheduling"
				class="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6 hover:shadow-xl transition-all duration-300 group"
			>
				<div class="flex items-center gap-4">
					<span class="text-4xl group-hover:scale-110 transition-transform">📅</span>
					<div>
						<h3 class="font-bold text-lg">Create Schedule</h3>
						<p class="text-blue-100 text-sm">Build a new work schedule</p>
					</div>
				</div>
			</a>

			<a
				href="/employees"
				class="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-6 hover:shadow-xl transition-all duration-300 group"
			>
				<div class="flex items-center gap-4">
					<span class="text-4xl group-hover:scale-110 transition-transform">👥</span>
					<div>
						<h3 class="font-bold text-lg">Manage Team</h3>
						<p class="text-green-100 text-sm">View and edit employees</p>
					</div>
				</div>
			</a>

			<a
				href="/templates"
				class="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-6 hover:shadow-xl transition-all duration-300 group"
			>
				<div class="flex items-center gap-4">
					<span class="text-4xl group-hover:scale-110 transition-transform">📋</span>
					<div>
						<h3 class="font-bold text-lg">Shift Templates</h3>
						<p class="text-purple-100 text-sm">Create reusable shifts</p>
					</div>
				</div>
			</a>
		</div>
	</div>
</div>

<style>
	/* Glass-morphism effect */
	:global(body) {
		@apply antialiased;
	}
</style>
