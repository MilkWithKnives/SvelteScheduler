<script lang="ts">
	let mobileMenuOpen = $state(false);

	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}
</script>

<header class="site-header">
	<div class="header-container">
		<a href="/fullscope" class="logo-link">
			<img src="/fullscope-logo-main.png" alt="Full Scope Media" class="logo" />
		</a>

		<!-- Desktop Navigation -->
		<nav class="main-nav">
			<a href="/fullscope/portfolio">Portfolio</a>
			<a href="/fullscope/services">Services</a>
			<a href="/fullscope/about">About</a>
			<a href="/fullscope/contact" class="contact-btn">Contact</a>
		</nav>

		<!-- Mobile Menu Button -->
		<button class="mobile-menu-btn" onclick={toggleMobileMenu} aria-label="Toggle menu">
			{#if mobileMenuOpen}
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M6 18L18 6M6 6l12 12" />
				</svg>
			{:else}
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M3 12h18M3 6h18M3 18h18" />
				</svg>
			{/if}
		</button>
	</div>

	<!-- Mobile Navigation Menu -->
	{#if mobileMenuOpen}
		<div class="mobile-nav">
			<a href="/fullscope/portfolio" onclick={toggleMobileMenu}>Portfolio</a>
			<a href="/fullscope/services" onclick={toggleMobileMenu}>Services</a>
			<a href="/fullscope/about" onclick={toggleMobileMenu}>About</a>
			<a href="/fullscope/contact" onclick={toggleMobileMenu}>Contact</a>
			<a href="/" onclick={toggleMobileMenu} class="back-link">← Back to Main Site</a>
		</div>
	{/if}
</header>

<style>
	/* Header */
	.site-header {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 100;
		background: rgba(255, 255, 255, 0.8);
		backdrop-filter: blur(20px);
		-webkit-backdrop-filter: blur(20px);
		border-bottom: 1px solid rgba(0, 0, 0, 0.1);
	}

	.header-container {
		max-width: 1400px;
		margin: 0 auto;
		padding: 20px 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.logo-link {
		display: block;
		line-height: 0;
	}

	.logo {
		height: 120px;
		width: auto;
		transition: opacity 0.3s ease;
	}

	.logo:hover {
		opacity: 0.8;
	}

	.main-nav {
		display: flex;
		align-items: center;
		gap: 40px;
	}

	.main-nav a {
		color: #1d1d1f;
		text-decoration: none;
		font-size: 17px;
		font-weight: 500;
		transition: color 0.3s ease;
	}

	.main-nav a:hover {
		color: #06c;
	}

	.contact-btn {
		padding: 10px 24px;
		background: #000000;
		color: #ffffff !important;
		border-radius: 100px;
		transition: all 0.3s ease;
	}

	.contact-btn:hover {
		background: #1d1d1f;
		transform: translateY(-2px);
	}

	/* Mobile Menu Button */
	.mobile-menu-btn {
		display: none;
		align-items: center;
		justify-content: center;
		padding: 8px;
		background: none;
		border: none;
		color: #1d1d1f;
		cursor: pointer;
		transition: all 0.3s ease;
	}

	.mobile-menu-btn:hover {
		opacity: 0.7;
	}

	/* Mobile Navigation */
	.mobile-nav {
		display: none;
		flex-direction: column;
		gap: 8px;
		padding: 20px;
		background: rgba(255, 255, 255, 0.95);
		border-top: 1px solid rgba(0, 0, 0, 0.1);
		animation: slideDown 0.3s ease;
	}

	.mobile-nav a {
		padding: 12px 16px;
		color: #1d1d1f;
		text-decoration: none;
		font-size: 17px;
		font-weight: 500;
		border-radius: 8px;
		transition: all 0.2s ease;
	}

	.mobile-nav a:hover {
		background: rgba(0, 0, 0, 0.05);
	}

	.mobile-nav a.contact-btn {
		background: #000000;
		color: #ffffff !important;
		text-align: center;
	}

	.mobile-nav a.back-link {
		margin-top: 12px;
		padding-top: 16px;
		border-top: 1px solid rgba(0, 0, 0, 0.1);
		font-size: 15px;
		color: #06c;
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

	/* Responsive */
	@media (max-width: 768px) {
		.main-nav {
			display: none;
		}

		.mobile-menu-btn {
			display: flex;
		}

		.mobile-nav {
			display: flex;
		}

		.logo {
			height: 80px;
		}

		.header-container {
			padding: 16px 24px;
		}
	}
</style>
