<script lang="ts">
	import { onMount } from 'svelte';
	import { fade, fly } from 'svelte/transition';
	import Navigation from '$lib/components/Navigation.svelte';

	let templates = $state<any[]>([]);
	let isLoading = $state(true);
	let error = $state<string | null>(null);
	let showCreateModal = $state(false);

	let newTemplate = $state({
		name: '',
		code: '',
		description: '',
		startTime: '',
		endTime: '',
		breakMinutes: '30',
		minEmployees: '1',
		maxEmployees: '5',
		color: '#3b82f6'
	});

	const organizationId = 'bb9d2d4d-fdee-4391-999f-e85c6bbfb25b';

	const colorOptions = [
		{ value: '#3b82f6', name: 'Blue' },
		{ value: '#10b981', name: 'Green' },
		{ value: '#8b5cf6', name: 'Purple' },
		{ value: '#f59e0b', name: 'Orange' },
		{ value: '#ef4444', name: 'Red' },
		{ value: '#06b6d4', name: 'Cyan' },
		{ value: '#ec4899', name: 'Pink' }
	];

	async function loadTemplates() {
		isLoading = true;
		error = null;

		try {
			const response = await fetch(`/api/shift-templates?organizationId=${organizationId}`);

			if (response.ok) {
				const data = await response.json();
				templates = data.data || [];
			} else {
				error = 'Failed to load shift templates';
			}
		} catch (err) {
			error = 'Network error loading templates';
			console.error('Error loading templates:', err);
		} finally {
			isLoading = false;
		}
	}

	async function createTemplate() {
		try {
			const response = await fetch('/api/shift-templates', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					...newTemplate,
					organizationId,
					breakMinutes: parseInt(newTemplate.breakMinutes) || 0,
					minEmployees: parseInt(newTemplate.minEmployees) || 1,
					maxEmployees: parseInt(newTemplate.maxEmployees) || 5
				})
			});

			if (response.ok) {
				showCreateModal = false;
				newTemplate = {
					name: '',
					code: '',
					description: '',
					startTime: '',
					endTime: '',
					breakMinutes: '30',
					minEmployees: '1',
					maxEmployees: '5',
					color: '#3b82f6'
				};
				await loadTemplates();
			} else {
				alert('Failed to create template');
			}
		} catch (err) {
			console.error('Error creating template:', err);
			alert('Error creating template');
		}
	}

	function calculateHours(startTime: string, endTime: string, breakMinutes: number): string {
		if (!startTime || !endTime) return '0';

		const [startH, startM] = startTime.split(':').map(Number);
		const [endH, endM] = endTime.split(':').map(Number);
		const startMinutes = startH * 60 + startM;
		const endMinutes = endH * 60 + endM;
		const totalMinutes = endMinutes - startMinutes - breakMinutes;
		return (totalMinutes / 60).toFixed(1);
	}

	onMount(() => {
		loadTemplates();
	});
</script>

<Navigation />
<div class="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 p-6">
	<div class="max-w-7xl mx-auto space-y-6">
		<!-- Header -->
		<div class="flex items-center justify-between" in:fly={{ y: -20, duration: 500 }}>
			<div>
				<h1 class="text-4xl font-bold text-gray-900 mb-2">
					📋 Shift Templates
				</h1>
				<p class="text-gray-600">
					Create reusable shift patterns to speed up scheduling
				</p>
			</div>

			<button
				onclick={() => showCreateModal = true}
				class="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 font-semibold"
			>
				<span class="text-xl">+</span>
				New Template
			</button>
		</div>

		{#if error}
			<div class="bg-red-50 border border-red-200 rounded-xl p-6 text-center" in:fade>
				<p class="text-red-600 mb-4">{error}</p>
				<button
					onclick={() => loadTemplates()}
					class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
				>
					Retry
				</button>
			</div>
		{/if}

		<!-- Templates Grid -->
		{#if isLoading}
			<div class="text-center py-20">
				<div class="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto"></div>
				<p class="text-gray-500 mt-4">Loading templates...</p>
			</div>
		{:else if templates.length === 0}
			<div
				class="bg-white/80 backdrop-blur-sm rounded-xl p-12 text-center shadow-lg"
				in:fly={{ y: 20, delay: 100, duration: 500 }}
			>
				<div class="text-6xl mb-4">📋</div>
				<h3 class="text-xl font-semibold text-gray-900 mb-2">No Templates Yet</h3>
				<p class="text-gray-600 mb-6">
					Create your first shift template to get started
				</p>
				<button
					onclick={() => showCreateModal = true}
					class="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
				>
					Create Template
				</button>
			</div>
		{:else}
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{#each templates as template, i}
					<div
						class="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300"
						in:fly={{ y: 20, delay: i * 50, duration: 500 }}
						style="border-top: 4px solid {template.color};"
					>
						<div class="flex items-start justify-between mb-4">
							<div>
								<h3 class="text-xl font-bold text-gray-900">{template.name}</h3>
								{#if template.code}
									<span class="text-sm text-gray-500">{template.code}</span>
								{/if}
							</div>
							<div
								class="w-8 h-8 rounded-full"
								style="background-color: {template.color};"
							></div>
						</div>

						{#if template.description}
							<p class="text-sm text-gray-600 mb-4">{template.description}</p>
						{/if}

						<div class="space-y-2 mb-4">
							<div class="flex items-center gap-2 text-sm">
								<span class="text-gray-600">⏰</span>
								<span class="font-medium text-gray-900">
									{template.startTime} - {template.endTime}
								</span>
							</div>

							<div class="flex items-center gap-2 text-sm">
								<span class="text-gray-600">☕</span>
								<span class="text-gray-700">
									{template.breakMinutes} min break
								</span>
							</div>

							<div class="flex items-center gap-2 text-sm">
								<span class="text-gray-600">📊</span>
								<span class="text-gray-700">
									{calculateHours(template.startTime, template.endTime, template.breakMinutes)} hours total
								</span>
							</div>

							<div class="flex items-center gap-2 text-sm">
								<span class="text-gray-600">👥</span>
								<span class="text-gray-700">
									{template.minEmployees} - {template.maxEmployees} employees
								</span>
							</div>
						</div>

						<div class="flex gap-2 pt-4 border-t border-gray-200">
							<button class="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
								Edit
							</button>
							<button class="flex-1 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium">
								Use
							</button>
						</div>
					</div>
				{/each}
			</div>
		{/if}

		<!-- Quick Stats -->
		{#if templates.length > 0}
			<div
				class="grid grid-cols-1 md:grid-cols-3 gap-4"
				in:fly={{ y: 20, delay: 300, duration: 500 }}
			>
				<div class="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
					<p class="text-sm text-gray-600 mb-1">Total Templates</p>
					<p class="text-3xl font-bold text-gray-900">{templates.length}</p>
				</div>

				<div class="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
					<p class="text-sm text-gray-600 mb-1">Most Common</p>
					<p class="text-xl font-bold text-gray-900">
						{templates.reduce((prev, curr) =>
							(prev.name?.length || 0) > (curr.name?.length || 0) ? prev : curr
						).name || 'N/A'}
					</p>
				</div>

				<div class="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
					<p class="text-sm text-gray-600 mb-1">Active Templates</p>
					<p class="text-3xl font-bold text-gray-900">
						{templates.filter(t => t.isActive).length}
					</p>
				</div>
			</div>
		{/if}
	</div>
</div>

<!-- Create Template Modal -->
{#if showCreateModal}
	<div
		class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
		transition:fade
		onclick={(e) => e.target === e.currentTarget && (showCreateModal = false)}
	>
		<div
			class="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
			in:fly={{ y: 20, duration: 300 }}
		>
			<h2 class="text-2xl font-bold text-gray-900 mb-6">Create Shift Template</h2>

			<form onsubmit={(e) => { e.preventDefault(); createTemplate(); }} class="space-y-4">
				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">
							Template Name *
						</label>
						<input
							type="text"
							bind:value={newTemplate.name}
							required
							placeholder="e.g., Morning Shift"
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">
							Code
						</label>
						<input
							type="text"
							bind:value={newTemplate.code}
							placeholder="e.g., MS"
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
						/>
					</div>
				</div>

				<div>
					<label class="block text-sm font-medium text-gray-700 mb-1">
						Description
					</label>
					<textarea
						bind:value={newTemplate.description}
						rows="2"
						placeholder="Describe this shift..."
						class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
					></textarea>
				</div>

				<div class="grid grid-cols-2 gap-4">
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">
							Start Time *
						</label>
						<input
							type="time"
							bind:value={newTemplate.startTime}
							required
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">
							End Time *
						</label>
						<input
							type="time"
							bind:value={newTemplate.endTime}
							required
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
						/>
					</div>
				</div>

				<div class="grid grid-cols-3 gap-4">
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">
							Break (min)
						</label>
						<input
							type="number"
							bind:value={newTemplate.breakMinutes}
							min="0"
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">
							Min Staff
						</label>
						<input
							type="number"
							bind:value={newTemplate.minEmployees}
							min="1"
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">
							Max Staff
						</label>
						<input
							type="number"
							bind:value={newTemplate.maxEmployees}
							min="1"
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
						/>
					</div>
				</div>

				<div>
					<label class="block text-sm font-medium text-gray-700 mb-1">
						Color Theme
					</label>
					<div class="flex gap-2 flex-wrap">
						{#each colorOptions as colorOption}
							<button
								type="button"
								onclick={() => newTemplate.color = colorOption.value}
								class="w-12 h-12 rounded-lg border-2 transition-all duration-200 hover:scale-110"
								class:border-gray-900={newTemplate.color === colorOption.value}
								class:border-gray-300={newTemplate.color !== colorOption.value}
								style="background-color: {colorOption.value};"
								title={colorOption.name}
							>
								{#if newTemplate.color === colorOption.value}
									<span class="text-white text-xl">✓</span>
								{/if}
							</button>
						{/each}
					</div>
				</div>

				{#if newTemplate.startTime && newTemplate.endTime}
					<div class="bg-blue-50 rounded-lg p-4">
						<p class="text-sm text-blue-900">
							<strong>Total Hours:</strong>
							{calculateHours(newTemplate.startTime, newTemplate.endTime, parseInt(newTemplate.breakMinutes) || 0)} hours
						</p>
					</div>
				{/if}

				<div class="flex gap-3 pt-4">
					<button
						type="submit"
						class="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-xl transition-all duration-300 font-semibold"
					>
						Create Template
					</button>
					<button
						type="button"
						onclick={() => showCreateModal = false}
						class="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
					>
						Cancel
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}
