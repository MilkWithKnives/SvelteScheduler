<script lang="ts">
	import '../app.css';
	import '$lib/styles/design-system.css';
	import { page } from '$app/stores';

	let { children } = $props();
	let mobileMenuOpen = $state(false);

	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	const structuredData = {
		"@context": "https://schema.org",
		"@type": "WebSite",
		"name": "ArbitrageHub",
		"description": "Professional scheduling, arbitrage tools, and full-scope media services",
		"url": "https://arbitragehub.com",
		"potentialAction": {
			"@type": "SearchAction",
			"target": "https://arbitragehub.com/search?q={search_term_string}",
			"query-input": "required name=search_term_string"
		}
	};
</script>

<svelte:head>
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<meta name="description" content="ArbitrageHub - Professional scheduling, arbitrage tools, and full-scope media services. Plan your day with beautiful task management." />
	<meta name="keywords" content="arbitrage, scheduling, task management, crypto arbitrage, full scope media" />
	<meta name="author" content="ArbitrageHub" />

	<!-- Open Graph / Facebook -->
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://arbitragehub.com/" />
	<meta property="og:title" content="ArbitrageHub - Smart Scheduling & Arbitrage Tools" />
	<meta property="og:description" content="Professional scheduling, arbitrage tools, and full-scope media services. Plan your day with beautiful task management." />
	<meta property="og:image" content="https://arbitragehub.com/og-image.jpg" />

	<!-- Twitter -->
	<meta property="twitter:card" content="summary_large_image" />
	<meta property="twitter:url" content="https://arbitragehub.com/" />
	<meta property="twitter:title" content="ArbitrageHub - Smart Scheduling & Arbitrage Tools" />
	<meta property="twitter:description" content="Professional scheduling, arbitrage tools, and full-scope media services." />
	<meta property="twitter:image" content="https://arbitragehub.com/og-image.jpg" />

	<link rel="canonical" href="https://arbitragehub.com{$page.url.pathname}" />

	{@html `<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`}
</svelte:head>

<div class="min-h-screen animated-gradient">
	<!-- Navigation with Glassmorphism -->
	<nav class="glass-card-static sticky top-0 z-40 border-b-0 shadow-2xl" role="navigation" aria-label="Main navigation">
		<div class="mx-auto max-w-7xl px-4 sm:px-6">
			<div class="flex h-16 sm:h-20 items-center justify-between">
				<div class="flex items-center gap-4 sm:gap-8 w-full sm:w-auto">
					<a href="/" class="flex items-center gap-2 sm:gap-3" aria-label="ArbitrageHub Home">
						<div class="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg animate-pulse-glow">
							<span class="text-xl sm:text-2xl" aria-hidden="true">⚡</span>
						</div>
						<span class="text-xl sm:text-2xl font-bold text-gradient">ArbitrageHub</span>
					</a>

					<!-- Mobile Menu Button -->
					<button
						class="mobile-menu-btn sm:hidden ml-auto"
						onclick={toggleMobileMenu}
						aria-label="Toggle menu"
						aria-expanded={mobileMenuOpen}
					>
						<svg
							class="h-6 w-6"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							aria-hidden="true"
						>
							{#if mobileMenuOpen}
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
							{:else}
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
							{/if}
						</svg>
					</button>

					<!-- Desktop Navigation -->
					<div class="hidden sm:flex gap-2 md:gap-3">
						<a
							href="/"
							class="nav-link {$page.url.pathname === '/' ? 'active' : ''}"
							aria-current={$page.url.pathname === '/' ? 'page' : undefined}
						>
							<span class="text-xl" aria-hidden="true">📅</span>
							<span>Schedule</span>
						</a>
						<a
							href="/arbitrage"
							class="nav-link {$page.url.pathname === '/arbitrage' ? 'active' : ''}"
							aria-current={$page.url.pathname === '/arbitrage' ? 'page' : undefined}
						>
							<span class="text-xl" aria-hidden="true">🚀</span>
							<span>Arbitrage</span>
						</a>
						<a
							href="/fullscope"
							class="nav-link {$page.url.pathname === '/fullscope' ? 'active' : ''}"
							aria-current={$page.url.pathname === '/fullscope' ? 'page' : undefined}
						>
							<span class="text-xl" aria-hidden="true">📸</span>
							<span>Full Scope</span>
						</a>
					</div>
				</div>
			</div>

			<!-- Mobile Navigation Menu -->
			{#if mobileMenuOpen}
				<div class="mobile-menu sm:hidden pb-4">
					<div class="flex flex-col gap-2">
						<a
							href="/"
							class="nav-link {$page.url.pathname === '/' ? 'active' : ''}"
							onclick={toggleMobileMenu}
							aria-current={$page.url.pathname === '/' ? 'page' : undefined}
						>
							<span class="text-xl" aria-hidden="true">📅</span>
							<span>Schedule</span>
						</a>
						<a
							href="/arbitrage"
							class="nav-link {$page.url.pathname === '/arbitrage' ? 'active' : ''}"
							onclick={toggleMobileMenu}
							aria-current={$page.url.pathname === '/arbitrage' ? 'page' : undefined}
						>
							<span class="text-xl" aria-hidden="true">🚀</span>
							<span>Arbitrage</span>
						</a>
						<a
							href="/fullscope"
							class="nav-link {$page.url.pathname === '/fullscope' ? 'active' : ''}"
							onclick={toggleMobileMenu}
							aria-current={$page.url.pathname === '/fullscope' ? 'page' : undefined}
						>
							<span class="text-xl" aria-hidden="true">📸</span>
							<span>Full Scope</span>
						</a>
					</div>
				</div>
			{/if}
		</div>
	</nav>

	<!-- Page Content with Animated Background -->
	<div class="relative">
		{@render children()}
	</div>

	<!-- Footer with Social Media Buttons -->
	<footer class="glass-card-static mt-8 sm:mt-12 border-t border-white/10" role="contentinfo">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
			<div class="flex flex-col items-center gap-4 sm:gap-6">
				<div class="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
					<p class="text-sm sm:text-base text-gray-300 text-center">Connect with us:</p>
					<div class="flex gap-3 sm:gap-4">
						<a
							href="https://facebook.com/arbitragehub"
							class="social-btn"
							aria-label="Visit our Facebook page"
							rel="noopener noreferrer"
							target="_blank"
						>
							<svg
								viewBox="0 0 24 24"
								xmlns="http://www.w3.org/2000/svg"
								fill="#1877F2"
								height="32"
								width="32"
								aria-hidden="true"
								class="sm:h-10 sm:w-10"
							>
								<path
									d="M22.675 0h-21.35C.595 0 0 .595 0 1.325v21.351C0 23.405.595 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.411c0-3.1 1.893-4.785 4.658-4.785 1.325 0 2.462.099 2.795.143v3.24h-1.918c-1.505 0-1.796.717-1.796 1.767v2.318h3.588l-.467 3.622h-3.121V24h6.116c.73 0 1.324-.595 1.324-1.324V1.325C24 .595 23.405 0 22.675 0z"
								></path>
							</svg>
						</a>
						<a
							href="https://google.com"
							class="social-btn"
							aria-label="Visit our Google page"
							rel="noopener noreferrer"
							target="_blank"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								role="img"
								fill="#0092E4"
								viewBox="0 0 24 24"
								height="32"
								width="32"
								aria-hidden="true"
								class="sm:h-10 sm:w-10"
							>
								<path
									d="M21.456 10.154c.123.659.19 1.348.19 2.067c0 5.624-3.764 9.623-9.449 9.623A9.841 9.841 0 0 1 2.353 12a9.841 9.841 0 0 1 9.844-9.844c2.658 0 4.879.978 6.583 2.566l-2.775 2.775V7.49c-1.033-.984-2.344-1.489-3.808-1.489c-3.248 0-5.888 2.744-5.888 5.993c0 3.248 2.64 5.998 5.888 5.998c2.947 0 4.953-1.685 5.365-3.999h-5.365v-3.839h9.26Z"
								></path>
							</svg>
						</a>
					</div>
				</div>
				<nav aria-label="Footer navigation" class="flex flex-wrap justify-center gap-3 sm:gap-4 text-sm">
					<a href="/" class="footer-link">Home</a>
					<span class="text-gray-500" aria-hidden="true">•</span>
					<a href="/arbitrage" class="footer-link">Arbitrage</a>
					<span class="text-gray-500" aria-hidden="true">•</span>
					<a href="/fullscope" class="footer-link">Full Scope</a>
					<span class="text-gray-500" aria-hidden="true">•</span>
					<a href="/privacy" class="footer-link">Privacy</a>
					<span class="text-gray-500" aria-hidden="true">•</span>
					<a href="/terms" class="footer-link">Terms</a>
				</nav>
				<p class="text-xs sm:text-sm text-gray-400 text-center">&copy; 2025 ArbitrageHub. All rights reserved.</p>
			</div>
		</div>
	</footer>
</div>

<style>
	.nav-link {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 10px 20px;
		border-radius: 12px;
		font-weight: 600;
		color: rgba(255, 255, 255, 0.7);
		background: rgba(31, 41, 55, 0.4);
		border: 1px solid rgba(255, 255, 255, 0.1);
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		backdrop-filter: blur(10px);
	}

	.nav-link:hover {
		color: white;
		background: rgba(55, 65, 81, 0.6);
		border-color: rgba(59, 130, 246, 0.5);
		transform: translateY(-2px);
	}

	.nav-link.active {
		color: white;
		background: linear-gradient(135deg, rgba(59, 130, 246, 0.6), rgba(147, 51, 234, 0.6));
		border-color: rgba(59, 130, 246, 0.7);
		box-shadow: 0 4px 20px rgba(59, 130, 246, 0.4);
	}

	/* Social Media Button */
	.social-btn {
		display: grid;
		place-items: center;
		background: #e3edf7;
		padding: 1.4em;
		border-radius: 10px;
		box-shadow: 6px 6px 10px -1px rgba(0, 0, 0, 0.15),
			-6px -6px 10px -1px rgba(255, 255, 255, 0.7);
		border: 1px solid rgba(0, 0, 0, 0);
		cursor: pointer;
		transition: transform 0.5s;
	}

	.social-btn:hover {
		box-shadow: inset 4px 4px 6px -1px rgba(0, 0, 0, 0.2),
			inset -4px -4px 6px -1px rgba(255, 255, 255, 0.7),
			-0.5px -0.5px 0px rgba(255, 255, 255, 1),
			0.5px 0.5px 0px rgba(0, 0, 0, 0.15), 0px 12px 10px -10px rgba(0, 0, 0, 0.05);
		border: 1px solid rgba(0, 0, 0, 0.1);
		transform: translateY(0.5em);
	}

	.social-btn svg {
		transition: transform 0.5s;
	}

	.social-btn:hover svg {
		transform: scale(0.9);
		fill: #333333;
	}

	/* Mobile Menu Button */
	.mobile-menu-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 8px;
		border-radius: 8px;
		color: white;
		background: rgba(31, 41, 55, 0.4);
		border: 1px solid rgba(255, 255, 255, 0.1);
		transition: all 0.3s ease;
	}

	.mobile-menu-btn:hover {
		background: rgba(55, 65, 81, 0.6);
		border-color: rgba(59, 130, 246, 0.5);
	}

	/* Mobile Menu */
	.mobile-menu {
		animation: slideDown 0.3s ease-out;
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		margin-top: 16px;
		padding-top: 16px;
	}

	@keyframes slideDown {
		from {
			opacity: 0;
			transform: translateY(-10px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	/* Footer Links */
	.footer-link {
		color: rgba(255, 255, 255, 0.7);
		transition: color 0.2s ease;
		text-decoration: none;
	}

	.footer-link:hover {
		color: rgba(59, 130, 246, 1);
	}

	/* Mobile Responsive Adjustments */
	@media (max-width: 640px) {
		.social-btn {
			padding: 1em;
		}

		.social-btn svg {
			height: 32px;
			width: 32px;
		}
	}

	/* Touch-friendly tap targets for mobile */
	@media (hover: none) and (pointer: coarse) {
		.nav-link,
		.social-btn,
		.mobile-menu-btn {
			min-height: 44px;
			min-width: 44px;
		}
	}
</style>
