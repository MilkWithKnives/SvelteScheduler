<script lang="ts">
	interface Task {
		id: string;
		title: string;
		color: string;
		gradient: string;
	}

	interface TimeSlot {
		time: string;
		task: Task | null;
	}

	// Available tasks that can be dragged
	let availableTasks = $state<Task[]>([
		{
			id: '1',
			title: 'Team Meeting',
			color: 'from-blue-500 to-blue-600',
			gradient: 'bg-gradient-to-br from-blue-500 to-blue-600'
		},
		{
			id: '2',
			title: 'Code Review',
			color: 'from-purple-500 to-purple-600',
			gradient: 'bg-gradient-to-br from-purple-500 to-purple-600'
		},
		{
			id: '3',
			title: 'Lunch Break',
			color: 'from-green-500 to-green-600',
			gradient: 'bg-gradient-to-br from-green-500 to-green-600'
		},
		{
			id: '4',
			title: 'Client Call',
			color: 'from-orange-500 to-orange-600',
			gradient: 'bg-gradient-to-br from-orange-500 to-orange-600'
		},
		{
			id: '5',
			title: 'Development',
			color: 'from-indigo-500 to-indigo-600',
			gradient: 'bg-gradient-to-br from-indigo-500 to-indigo-600'
		},
		{
			id: '6',
			title: 'Documentation',
			color: 'from-pink-500 to-pink-600',
			gradient: 'bg-gradient-to-br from-pink-500 to-pink-600'
		}
	]);

	// Schedule slots from 9 AM to 5 PM
	let schedule = $state<TimeSlot[]>([
		{ time: '9:00 AM', task: null },
		{ time: '10:00 AM', task: null },
		{ time: '11:00 AM', task: null },
		{ time: '12:00 PM', task: null },
		{ time: '1:00 PM', task: null },
		{ time: '2:00 PM', task: null },
		{ time: '3:00 PM', task: null },
		{ time: '4:00 PM', task: null },
		{ time: '5:00 PM', task: null }
	]);

	let draggedTask = $state<Task | null>(null);
	let draggedFrom = $state<'available' | 'schedule' | null>(null);
	let draggedSlotIndex = $state<number | null>(null);

	function handleDragStart(task: Task, from: 'available' | 'schedule', slotIndex?: number) {
		draggedTask = task;
		draggedFrom = from;
		if (slotIndex !== undefined) {
			draggedSlotIndex = slotIndex;
		}
	}

	function handleDragOver(event: DragEvent) {
		event.preventDefault();
	}

	function handleDrop(event: DragEvent, slotIndex: number) {
		event.preventDefault();

		if (!draggedTask) return;

		// If dragging from schedule, clear the old slot
		if (draggedFrom === 'schedule' && draggedSlotIndex !== null) {
			schedule[draggedSlotIndex].task = null;
		}

		// Place task in new slot
		schedule[slotIndex].task = draggedTask;

		// Reset drag state
		draggedTask = null;
		draggedFrom = null;
		draggedSlotIndex = null;
	}

	function removeFromSchedule(slotIndex: number) {
		schedule[slotIndex].task = null;
	}
</script>

<div class="min-h-screen p-8">
	<div class="mx-auto max-w-7xl animate-fade-in-up">
		<!-- Header -->
		<div class="mb-8">
			<div class="flex items-center justify-between mb-4">
				<div>
					<h1 class="mb-2 text-5xl font-bold text-white">Drag & Drop Schedule</h1>
					<p class="text-lg text-gray-300">Plan your day with beautiful task management</p>
				</div>
				<a
					href="/dashboard"
					class="px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-xl font-bold text-lg shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 flex items-center gap-3 border border-white/20"
					style="animation: pulse-glow 2s ease-in-out infinite;"
				>
					<span class="text-2xl">⚡</span>
					<div class="text-left">
						<div class="text-sm opacity-90">Launch</div>
						<div>ShiftWizard</div>
					</div>
					<span class="text-2xl">→</span>
				</a>
			</div>
		</div>

		<div class="grid gap-8 lg:grid-cols-[1fr_2fr]">
			<!-- Available Tasks -->
			<div class="glass-card p-6">
				<div class="mb-6 flex items-center gap-3">
					<span class="text-3xl">📋</span>
					<h2 class="text-2xl font-bold text-white">Available Tasks</h2>
				</div>
				<div class="space-y-3">
					{#each availableTasks as task, i (task.id)}
						<div
							draggable="true"
							ondragstart={() => handleDragStart(task, 'available')}
							class="task-card"
							style="animation-delay: {i * 50}ms"
							role="button"
							tabindex="0"
						>
							<div class="task-gradient {task.gradient}"></div>
							<div class="task-content">
								<p class="font-bold text-white">{task.title}</p>
								<div class="mt-1 text-xs text-gray-300 opacity-70">Drag to schedule →</div>
							</div>
						</div>
					{/each}
				</div>
			</div>

			<!-- Schedule Grid -->
			<div class="glass-card p-6">
				<div class="mb-6 flex items-center gap-3">
					<span class="text-3xl">🗓️</span>
					<h2 class="text-2xl font-bold text-white">Today's Schedule</h2>
				</div>
				<div class="space-y-3">
					{#each schedule as slot, index (slot.time)}
						<div
							ondragover={handleDragOver}
							ondrop={(e) => handleDrop(e, index)}
							class="schedule-slot"
							style="animation-delay: {index * 30}ms"
							role="button"
							tabindex="0"
						>
							<div class="time-badge">
								<span class="font-bold text-white">{slot.time}</span>
							</div>

							<div class="flex-1">
								{#if slot.task}
									<div
										draggable="true"
										ondragstart={() => handleDragStart(slot.task!, 'schedule', index)}
										class="scheduled-task {slot.task.gradient}"
									>
										<p class="font-bold text-white">{slot.task.title}</p>
										<button
											onclick={() => removeFromSchedule(index)}
											class="remove-btn"
											type="button"
											aria-label="Remove task"
										>
											✕
										</button>
									</div>
								{:else}
									<div class="empty-slot">
										<p class="text-gray-400 italic">Drop a task here</p>
									</div>
								{/if}
							</div>
						</div>
					{/each}
				</div>
			</div>
		</div>

		<!-- Instructions -->
		<div class="glass-card mt-8 border-l-4 border-blue-500 p-6">
			<div class="flex items-start gap-4">
				<span class="text-3xl">💡</span>
				<div>
					<h3 class="mb-2 text-lg font-bold text-white">How to use</h3>
					<p class="text-gray-300">
						<strong>Drag</strong> tasks from the left panel to your schedule. <strong>Rearrange</strong>
						them by dragging between time slots. <strong>Remove</strong> tasks by clicking the ✕ button.
					</p>
				</div>
			</div>
		</div>
	</div>
</div>

<style>
	/* Task Cards */
	.task-card {
		position: relative;
		display: flex;
		align-items: center;
		gap: 16px;
		padding: 16px;
		background: rgba(31, 41, 55, 0.5);
		backdrop-filter: blur(10px);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 14px;
		cursor: move;
		overflow: hidden;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		animation: fade-in 0.4s ease-out forwards;
		opacity: 0;
	}

	.task-card:hover {
		transform: translateX(8px) scale(1.02);
		border-color: rgba(255, 255, 255, 0.3);
		box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
	}

	.task-card:active {
		cursor: grabbing;
		transform: scale(0.98);
	}

	.task-gradient {
		position: absolute;
		left: 0;
		top: 0;
		bottom: 0;
		width: 6px;
		border-radius: 14px 0 0 14px;
	}

	.task-content {
		flex: 1;
		margin-left: 12px;
	}

	/* Schedule Slots */
	.schedule-slot {
		display: flex;
		align-items: center;
		gap: 16px;
		padding: 16px;
		background: rgba(17, 24, 39, 0.4);
		backdrop-filter: blur(10px);
		border: 2px dashed rgba(255, 255, 255, 0.1);
		border-radius: 14px;
		transition: all 0.3s ease;
		animation: fade-in 0.4s ease-out forwards;
		opacity: 0;
	}

	.schedule-slot:hover {
		background: rgba(31, 41, 55, 0.5);
		border-color: rgba(59, 130, 246, 0.5);
		box-shadow: 0 0 30px rgba(59, 130, 246, 0.2);
	}

	.time-badge {
		display: flex;
		align-items: center;
		justify-content: center;
		min-width: 100px;
		padding: 8px 16px;
		background: linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(147, 51, 234, 0.3));
		border: 1px solid rgba(59, 130, 246, 0.5);
		border-radius: 10px;
		backdrop-filter: blur(10px);
	}

	/* Scheduled Tasks */
	.scheduled-task {
		position: relative;
		padding: 16px 48px 16px 20px;
		border-radius: 12px;
		cursor: move;
		transition: all 0.3s ease;
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
	}

	.scheduled-task:hover {
		transform: translateX(4px) scale(1.02);
		box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
	}

	.scheduled-task:active {
		cursor: grabbing;
		transform: scale(0.98);
	}

	.remove-btn {
		position: absolute;
		right: 12px;
		top: 50%;
		transform: translateY(-50%);
		width: 28px;
		height: 28px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: rgba(255, 255, 255, 0.2);
		border: 1px solid rgba(255, 255, 255, 0.3);
		border-radius: 8px;
		color: white;
		font-weight: bold;
		opacity: 0;
		transition: all 0.2s ease;
	}

	.scheduled-task:hover .remove-btn {
		opacity: 1;
	}

	.remove-btn:hover {
		background: rgba(239, 68, 68, 0.8);
		border-color: rgba(239, 68, 68, 1);
		transform: translateY(-50%) scale(1.1);
	}

	.empty-slot {
		padding: 16px;
		border-radius: 12px;
		background: rgba(17, 24, 39, 0.3);
		border: 1px dashed rgba(255, 255, 255, 0.1);
		transition: all 0.3s ease;
	}

	.schedule-slot:hover .empty-slot {
		background: rgba(31, 41, 55, 0.4);
		border-color: rgba(59, 130, 246, 0.3);
	}

	/* Animations */
	@keyframes fade-in {
		from {
			opacity: 0;
			transform: translateY(10px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@keyframes pulse-glow {
		0%, 100% {
			box-shadow: 0 0 20px rgba(59, 130, 246, 0.5), 0 0 40px rgba(147, 51, 234, 0.3);
		}
		50% {
			box-shadow: 0 0 30px rgba(59, 130, 246, 0.8), 0 0 60px rgba(147, 51, 234, 0.6);
		}
	}
</style>
