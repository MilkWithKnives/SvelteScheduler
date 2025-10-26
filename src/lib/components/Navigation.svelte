<script lang="ts">
	import { page } from '$app/stores';

	const navLinks = [
		{ href: '/dashboard', label: 'Dashboard', icon: '📊' },
		{ href: '/scheduling', label: 'Scheduling', icon: '📅' },
		{ href: '/employees', label: 'Employees', icon: '👥' },
		{ href: '/templates', label: 'Templates', icon: '📋' }
	];

	function isActive(href: string): boolean {
		return $page.url.pathname === href;
	}
</script>

<nav class="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40 shadow-sm">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex items-center justify-between h-16">
			<!-- Logo -->
			<a href="/dashboard" class="flex items-center gap-2">
				<div class="text-3xl">⚡</div>
				<span class="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
					ShiftWizard
				</span>
			</a>

			<!-- Desktop Navigation -->
			<div class="hidden md:flex items-center gap-1">
				{#each navLinks as link}
					<a
						href={link.href}
						class="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
							{isActive(link.href)
							? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
							: 'text-gray-700 hover:bg-gray-100'}"
					>
						<span class="mr-1">{link.icon}</span>
						{link.label}
					</a>
				{/each}
			</div>

			<!-- User Menu -->
			<div class="flex items-center gap-4">
				<div class="hidden sm:block text-sm text-gray-700">
					<span class="font-medium">Demo User</span>
				</div>
				<div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
					D
				</div>
			</div>
		</div>

		<!-- Mobile Navigation -->
		<div class="md:hidden pb-3 flex gap-2 overflow-x-auto">
			{#each navLinks as link}
				<a
					href={link.href}
					class="px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200
						{isActive(link.href)
						? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
						: 'bg-gray-100 text-gray-700'}"
				>
					<span class="mr-1">{link.icon}</span>
					{link.label}
				</a>
			{/each}
		</div>
	</div>
</nav>
