<script lang="ts">
	import { onMount } from 'svelte';
	import { fade, fly, slide } from 'svelte/transition';
	import Navigation from '$lib/components/Navigation.svelte';

	// Svelte 5 runes
	let employees = $state<any[]>([]);
	let isLoading = $state(true);
	let error = $state<string | null>(null);
	let searchQuery = $state('');
	let selectedDepartment = $state('all');
	let showAddModal = $state(false);

	// Form state for adding employee
	let newEmployee = $state({
		fullName: '',
		email: '',
		username: '',
		phone: '',
		role: 'employee',
		department: '',
		position: '',
		hourlyRate: '',
		maxHoursPerWeek: '40'
	});

	const organizationId = 'bb9d2d4d-fdee-4391-999f-e85c6bbfb25b';

	// Derived state - filtered employees
	const filteredEmployees = $derived(() => {
		let result = employees;

		if (searchQuery) {
			result = result.filter(emp =>
				emp.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
				emp.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
				emp.position?.toLowerCase().includes(searchQuery.toLowerCase())
			);
		}

		if (selectedDepartment !== 'all') {
			result = result.filter(emp => emp.department === selectedDepartment);
		}

		return result;
	});

	const departments = $derived(() => {
		const depts = new Set(employees.map(e => e.department).filter(Boolean));
		return Array.from(depts).sort();
	});

	async function loadEmployees() {
		isLoading = true;
		error = null;

		try {
			const response = await fetch(`/api/employees?organizationId=${organizationId}`);

			if (response.ok) {
				const data = await response.json();
				employees = data.data || [];
			} else {
				error = 'Failed to load employees';
			}
		} catch (err) {
			error = 'Network error loading employees';
			console.error('Error loading employees:', err);
		} finally {
			isLoading = false;
		}
	}

	async function addEmployee() {
		try {
			const response = await fetch('/api/employees', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					...newEmployee,
					organizationId,
					hourlyRate: parseFloat(newEmployee.hourlyRate) || null,
					maxHoursPerWeek: parseInt(newEmployee.maxHoursPerWeek) || 40
				})
			});

			if (response.ok) {
				showAddModal = false;
				// Reset form
				newEmployee = {
					fullName: '',
					email: '',
					username: '',
					phone: '',
					role: 'employee',
					department: '',
					position: '',
					hourlyRate: '',
					maxHoursPerWeek: '40'
				};
				await loadEmployees();
			} else {
				alert('Failed to add employee');
			}
		} catch (err) {
			console.error('Error adding employee:', err);
			alert('Error adding employee');
		}
	}

	async function toggleEmployeeStatus(employeeId: string, currentStatus: boolean) {
		try {
			const response = await fetch(`/api/employees/${employeeId}`, {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ isActive: !currentStatus })
			});

			if (response.ok) {
				await loadEmployees();
			}
		} catch (err) {
			console.error('Error toggling employee status:', err);
		}
	}

	function getRoleBadgeColor(role: string): string {
		const colors: Record<string, string> = {
			super_admin: 'bg-purple-100 text-purple-800',
			admin: 'bg-red-100 text-red-800',
			manager: 'bg-blue-100 text-blue-800',
			employee: 'bg-green-100 text-green-800'
		};
		return colors[role] || 'bg-gray-100 text-gray-800';
	}

	onMount(() => {
		loadEmployees();
	});
</script>

<Navigation />
<div class="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 p-6">
	<div class="max-w-7xl mx-auto space-y-6">
		<!-- Header -->
		<div class="flex items-center justify-between" in:fly={{ y: -20, duration: 500 }}>
			<div>
				<h1 class="text-4xl font-bold text-gray-900 mb-2">
					👥 Employee Management
				</h1>
				<p class="text-gray-600">
					Manage your team members and their roles
				</p>
			</div>

			<button
				onclick={() => showAddModal = true}
				class="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 font-semibold"
			>
				<span class="text-xl">+</span>
				Add Employee
			</button>
		</div>

		<!-- Filters -->
		<div
			class="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20"
			in:fly={{ y: 20, delay: 100, duration: 500 }}
		>
			<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
				<div>
					<label class="block text-sm font-medium text-gray-700 mb-2">
						🔍 Search Employees
					</label>
					<input
						type="text"
						bind:value={searchQuery}
						placeholder="Search by name, email, or position..."
						class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
					/>
				</div>

				<div>
					<label class="block text-sm font-medium text-gray-700 mb-2">
						🏢 Department
					</label>
					<select
						bind:value={selectedDepartment}
						class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
					>
						<option value="all">All Departments</option>
						{#each departments() as dept}
							<option value={dept}>{dept}</option>
						{/each}
					</select>
				</div>
			</div>
		</div>

		<!-- Employee List -->
		<div
			class="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 overflow-hidden"
			in:fly={{ y: 20, delay: 200, duration: 500 }}
		>
			{#if isLoading}
				<div class="text-center py-12">
					<div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
					<p class="text-gray-500 mt-4">Loading employees...</p>
				</div>
			{:else if error}
				<div class="text-center py-12">
					<p class="text-red-600 mb-4">{error}</p>
					<button
						onclick={() => loadEmployees()}
						class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
					>
						Retry
					</button>
				</div>
			{:else if filteredEmployees().length === 0}
				<div class="text-center py-12">
					<p class="text-gray-500 text-lg mb-2">No employees found</p>
					<p class="text-gray-400">Try adjusting your filters or add a new employee</p>
				</div>
			{:else}
				<div class="overflow-x-auto">
					<table class="w-full">
						<thead class="bg-gray-50 border-b border-gray-200">
							<tr>
								<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Employee
								</th>
								<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Role
								</th>
								<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Department
								</th>
								<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Contact
								</th>
								<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Status
								</th>
								<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Actions
								</th>
							</tr>
						</thead>
						<tbody class="bg-white divide-y divide-gray-200">
							{#each filteredEmployees() as employee, i (employee.id)}
								<tr
									class="hover:bg-gray-50 transition-colors"
									in:fly={{ x: -20, delay: i * 50, duration: 300 }}
								>
									<td class="px-6 py-4 whitespace-nowrap">
										<div class="flex items-center">
											<div class="flex-shrink-0 h-10 w-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
												{employee.fullName?.charAt(0) || '?'}
											</div>
											<div class="ml-4">
												<div class="text-sm font-medium text-gray-900">
													{employee.fullName}
												</div>
												<div class="text-sm text-gray-500">
													{employee.position || 'No position'}
												</div>
											</div>
										</div>
									</td>
									<td class="px-6 py-4 whitespace-nowrap">
										<span class="px-3 py-1 rounded-full text-xs font-medium {getRoleBadgeColor(employee.role)}">
											{employee.role}
										</span>
									</td>
									<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
										{employee.department || 'N/A'}
									</td>
									<td class="px-6 py-4 whitespace-nowrap">
										<div class="text-sm text-gray-900">{employee.email}</div>
										<div class="text-sm text-gray-500">{employee.phone || 'No phone'}</div>
									</td>
									<td class="px-6 py-4 whitespace-nowrap">
										<span class="px-3 py-1 rounded-full text-xs font-medium {employee.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
											{employee.isActive ? 'Active' : 'Inactive'}
										</span>
									</td>
									<td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
										<button
											onclick={() => toggleEmployeeStatus(employee.id, employee.isActive)}
											class="text-blue-600 hover:text-blue-900 mr-3"
										>
											{employee.isActive ? 'Deactivate' : 'Activate'}
										</button>
										<button class="text-gray-600 hover:text-gray-900">
											Edit
										</button>
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			{/if}
		</div>
	</div>
</div>

<!-- Add Employee Modal -->
{#if showAddModal}
	<div
		class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
		transition:fade
		onclick={(e) => e.target === e.currentTarget && (showAddModal = false)}
	>
		<div
			class="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
			in:fly={{ y: 20, duration: 300 }}
		>
			<h2 class="text-2xl font-bold text-gray-900 mb-6">Add New Employee</h2>

			<form onsubmit={(e) => { e.preventDefault(); addEmployee(); }} class="space-y-4">
				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">
							Full Name *
						</label>
						<input
							type="text"
							bind:value={newEmployee.fullName}
							required
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">
							Email *
						</label>
						<input
							type="email"
							bind:value={newEmployee.email}
							required
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">
							Username *
						</label>
						<input
							type="text"
							bind:value={newEmployee.username}
							required
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">
							Phone
						</label>
						<input
							type="tel"
							bind:value={newEmployee.phone}
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">
							Role *
						</label>
						<select
							bind:value={newEmployee.role}
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
						>
							<option value="employee">Employee</option>
							<option value="manager">Manager</option>
							<option value="admin">Admin</option>
						</select>
					</div>

					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">
							Department
						</label>
						<input
							type="text"
							bind:value={newEmployee.department}
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">
							Position
						</label>
						<input
							type="text"
							bind:value={newEmployee.position}
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">
							Hourly Rate ($)
						</label>
						<input
							type="number"
							step="0.01"
							bind:value={newEmployee.hourlyRate}
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">
							Max Hours/Week
						</label>
						<input
							type="number"
							bind:value={newEmployee.maxHoursPerWeek}
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
						/>
					</div>
				</div>

				<div class="flex gap-3 pt-4">
					<button
						type="submit"
						class="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-xl transition-all duration-300 font-semibold"
					>
						Add Employee
					</button>
					<button
						type="button"
						onclick={() => showAddModal = false}
						class="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
					>
						Cancel
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}
