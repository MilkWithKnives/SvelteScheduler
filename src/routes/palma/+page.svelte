<script lang="ts">
	import { onMount } from 'svelte';

	let scrollY = $state(0);
	let mobileMenuOpen = $state(false);
	let email = $state('');
	let newsletterSuccess = $state(false);

	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	function handleNewsletterSubmit(e: Event) {
		e.preventDefault();
		newsletterSuccess = true;
		email = '';
		setTimeout(() => {
			newsletterSuccess = false;
		}, 3000);
	}

	onMount(() => {
		const handleScroll = () => {
			scrollY = window.scrollY;
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		return () => window.removeEventListener('scroll', handleScroll);
	});
</script>

<svelte:head>
	<title>Palma — Luxury Real Estate Photography</title>
</svelte:head>

<div class="palma-site">
	<!-- Fixed Navigation -->
	<header class="fixed-header" class:scrolled={scrollY > 50}>
		<div class="header-container">
			<a href="/palma" class="logo">PALMA</a>

			<!-- Desktop Navigation -->
			<nav class="desktop-nav">
				<a href="#services">Services</a>
				<a href="#portfolio">Portfolio</a>
				<a href="#about">About</a>
				<a href="#contact" class="cta-button">Book Us</a>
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

		<!-- Mobile Navigation -->
		{#if mobileMenuOpen}
			<div class="mobile-nav">
				<a href="#services" onclick={toggleMobileMenu}>Services</a>
				<a href="#portfolio" onclick={toggleMobileMenu}>Portfolio</a>
				<a href="#about" onclick={toggleMobileMenu}>About</a>
				<a href="#contact" onclick={toggleMobileMenu} class="cta-button">Book Us</a>
			</div>
		{/if}
	</header>

	<!-- Hero Section -->
	<section class="hero-section">
		<div class="hero-image">
			<img src="/portfolio-1.jpg" alt="Luxury Property" />
			<div class="hero-overlay"></div>
		</div>
		<div class="hero-content">
			<h1 class="hero-title">Capturing Your Vision</h1>
			<p class="hero-subtitle">Premium Photography & Videography for Luxury Real Estate</p>
		</div>
	</section>

	<!-- Services Section -->
	<section id="services" class="services-section">
		<div class="container">
			<div class="services-grid">
				<div class="service-card">
					<div class="service-image">
						<img src="/portfolio-2.jpg" alt="Photography" />
					</div>
					<h3 class="service-title">Photography</h3>
					<p class="service-description">
						Professional property photography that captures the essence and unique character of each space
					</p>
					<a href="#contact" class="service-link">Learn more →</a>
				</div>

				<div class="service-card">
					<div class="service-image">
						<img src="/portfolio-3.jpg" alt="Video" />
					</div>
					<h3 class="service-title">Video</h3>
					<p class="service-description">
						Cinematic video tours that bring properties to life and engage potential buyers
					</p>
					<a href="#contact" class="service-link">Learn more →</a>
				</div>

				<div class="service-card">
					<div class="service-image">
						<img src="/portfolio-4.jpg" alt="Aerial Drone" />
					</div>
					<h3 class="service-title">Aerial Drone</h3>
					<p class="service-description">
						Stunning aerial perspectives showcasing properties and their surrounding landscapes
					</p>
					<a href="#contact" class="service-link">Learn more →</a>
				</div>
			</div>
		</div>
	</section>

	<!-- Portfolio Section -->
	<section id="portfolio" class="portfolio-section">
		<div class="container">
			<h2 class="section-title">Featured Properties</h2>

			<div class="portfolio-grid">
				<div class="portfolio-item">
					<img src="/portfolio-5.jpg" alt="Property" />
					<div class="portfolio-overlay">
						<span class="location-tag">Brighton, MI</span>
					</div>
				</div>

				<div class="portfolio-item large">
					<img src="/portfolio-6.jpg" alt="Property" />
					<div class="portfolio-overlay">
						<span class="location-tag">Ann Arbor, MI</span>
					</div>
				</div>

				<div class="portfolio-item">
					<img src="/portfolio-7.jpg" alt="Property" />
					<div class="portfolio-overlay">
						<span class="location-tag">Detroit, MI</span>
					</div>
				</div>

				<div class="portfolio-item">
					<img src="/portfolio-8.jpg" alt="Property" />
					<div class="portfolio-overlay">
						<span class="location-tag">Grand Rapids, MI</span>
					</div>
				</div>

				<div class="portfolio-item large">
					<img src="/portfolio-9.jpg" alt="Property" />
					<div class="portfolio-overlay">
						<span class="location-tag">Bloomfield Hills, MI</span>
					</div>
				</div>

				<div class="portfolio-item">
					<img src="/portfolio-10.jpg" alt="Property" />
					<div class="portfolio-overlay">
						<span class="location-tag">Troy, MI</span>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- About Section -->
	<section id="about" class="about-section">
		<div class="about-grid">
			<div class="about-image">
				<img src="/portfolio-11.jpg" alt="About" />
			</div>
			<div class="about-content">
				<h2 class="about-title">Excellence in Every Frame</h2>
				<p class="about-text">
					With years of experience in luxury real estate photography, we understand what it takes to
					make properties stand out in a competitive market. Our expertise combines technical
					precision with artistic vision to create stunning visuals that sell.
				</p>
				<p class="about-text">
					From intimate interior details to sweeping aerial views, we capture every angle that
					matters. Our commitment to quality and client satisfaction has made us the trusted choice
					for top real estate professionals.
				</p>
			</div>
		</div>
	</section>

	<!-- Newsletter Section -->
	<section id="contact" class="newsletter-section">
		<div class="container">
			<div class="newsletter-content">
				<h2 class="newsletter-title">Stay Connected</h2>
				<p class="newsletter-subtitle">Get updates on our latest work and exclusive offers</p>

				{#if newsletterSuccess}
					<p class="success-message">Thank you! You've been added to our mailing list.</p>
				{:else}
					<form class="newsletter-form" onsubmit={handleNewsletterSubmit}>
						<input
							type="email"
							bind:value={email}
							placeholder="Enter your email"
							required
							class="newsletter-input"
						/>
						<button type="submit" class="newsletter-button">Subscribe</button>
					</form>
				{/if}
			</div>
		</div>
	</section>

	<!-- Instagram Gallery -->
	<section class="instagram-section">
		<div class="container">
			<h3 class="instagram-title">@FullScopeMedia</h3>
			<div class="instagram-grid">
				{#each Array.from({ length: 8 }, (_, i) => i + 12) as num}
					<div class="instagram-item">
						<img src="/portfolio-{num}.jpg" alt="Instagram post" />
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Footer -->
	<footer class="footer">
		<div class="container">
			<div class="footer-grid">
				<div class="footer-column">
					<h4 class="footer-title">PALMA</h4>
					<p class="footer-text">Premium Real Estate Photography</p>
				</div>

				<div class="footer-column">
					<h5 class="footer-heading">Services</h5>
					<a href="#services">Photography</a>
					<a href="#services">Video</a>
					<a href="#services">Aerial Drone</a>
				</div>

				<div class="footer-column">
					<h5 class="footer-heading">Company</h5>
					<a href="#about">About</a>
					<a href="#portfolio">Portfolio</a>
					<a href="#contact">Contact</a>
				</div>

				<div class="footer-column">
					<h5 class="footer-heading">Connect</h5>
					<a href="https://instagram.com" target="_blank">Instagram</a>
					<a href="https://facebook.com" target="_blank">Facebook</a>
					<a href="https://linkedin.com" target="_blank">LinkedIn</a>
				</div>
			</div>

			<div class="footer-bottom">
				<p>© 2025 Palma. All rights reserved.</p>
			</div>
		</div>
	</footer>
</div>

<style>
	/* Base Styles */
	.palma-site {
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,
			sans-serif;
		color: #1a1a1a;
		background: #ffffff;
		line-height: 1.6;
	}

	.container {
		max-width: 1400px;
		margin: 0 auto;
		padding: 0 5vw;
	}

	/* Fixed Header */
	.fixed-header {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 100;
		background: rgba(255, 255, 255, 0.95);
		backdrop-filter: blur(10px);
		transition: all 0.3s ease;
		border-bottom: 1px solid transparent;
	}

	.fixed-header.scrolled {
		background: rgba(255, 255, 255, 0.98);
		border-bottom-color: rgba(0, 0, 0, 0.1);
		box-shadow: 0 2px 20px rgba(0, 0, 0, 0.05);
	}

	.header-container {
		max-width: 1400px;
		margin: 0 auto;
		padding: 1.5rem 5vw;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.logo {
		font-size: 1.5rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		text-decoration: none;
		color: #1a1a1a;
	}

	.desktop-nav {
		display: flex;
		align-items: center;
		gap: 2.5rem;
	}

	.desktop-nav a {
		text-decoration: none;
		color: #1a1a1a;
		font-size: 0.95rem;
		font-weight: 500;
		transition: opacity 0.3s ease;
	}

	.desktop-nav a:hover {
		opacity: 0.6;
	}

	.cta-button {
		padding: 0.75rem 2rem !important;
		background: #1a1a1a;
		color: #ffffff !important;
		border-radius: 2px;
		font-weight: 600;
	}

	.cta-button:hover {
		background: #333 !important;
		opacity: 1 !important;
	}

	.mobile-menu-btn {
		display: none;
		background: none;
		border: none;
		cursor: pointer;
		padding: 0.5rem;
		color: #1a1a1a;
	}

	.mobile-nav {
		display: none;
		flex-direction: column;
		gap: 0.5rem;
		padding: 1rem 5vw 2rem;
		border-top: 1px solid rgba(0, 0, 0, 0.1);
	}

	.mobile-nav a {
		padding: 0.75rem 0;
		text-decoration: none;
		color: #1a1a1a;
		font-weight: 500;
	}

	@media (max-width: 768px) {
		.desktop-nav {
			display: none;
		}

		.mobile-menu-btn {
			display: block;
		}

		.mobile-nav {
			display: flex;
		}
	}

	/* Hero Section */
	.hero-section {
		position: relative;
		height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}

	.hero-image {
		position: absolute;
		inset: 0;
		z-index: 1;
	}

	.hero-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.hero-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.5));
	}

	.hero-content {
		position: relative;
		z-index: 10;
		text-align: center;
		color: #ffffff;
		max-width: 800px;
		padding: 0 2rem;
	}

	.hero-title {
		font-size: clamp(3rem, 8vw, 6rem);
		font-weight: 300;
		letter-spacing: -0.02em;
		margin: 0 0 1.5rem 0;
		line-height: 1.1;
	}

	.hero-subtitle {
		font-size: clamp(1rem, 2vw, 1.25rem);
		font-weight: 400;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		opacity: 0.9;
	}

	/* Services Section */
	.services-section {
		padding: 8rem 0;
	}

	.services-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 4rem;
	}

	.service-card {
		text-align: center;
	}

	.service-image {
		width: 100%;
		aspect-ratio: 4/3;
		overflow: hidden;
		margin-bottom: 2rem;
	}

	.service-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.6s ease;
	}

	.service-card:hover .service-image img {
		transform: scale(1.05);
	}

	.service-title {
		font-size: 1.5rem;
		font-weight: 600;
		margin: 0 0 1rem 0;
		letter-spacing: 0.02em;
	}

	.service-description {
		font-size: 1rem;
		color: #666;
		margin: 0 0 1.5rem 0;
		line-height: 1.8;
	}

	.service-link {
		display: inline-block;
		text-decoration: none;
		color: #1a1a1a;
		font-weight: 500;
		transition: opacity 0.3s ease;
	}

	.service-link:hover {
		opacity: 0.6;
	}

	/* Portfolio Section */
	.portfolio-section {
		padding: 8rem 0;
		background: #f9f9f9;
	}

	.section-title {
		font-size: clamp(2.5rem, 5vw, 4rem);
		font-weight: 300;
		text-align: center;
		margin: 0 0 4rem 0;
		letter-spacing: -0.02em;
	}

	.portfolio-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 2rem;
	}

	.portfolio-item {
		position: relative;
		aspect-ratio: 1;
		overflow: hidden;
		cursor: pointer;
	}

	.portfolio-item.large {
		grid-column: span 2;
		aspect-ratio: 2/1;
	}

	.portfolio-item img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.6s ease;
	}

	.portfolio-item:hover img {
		transform: scale(1.1);
	}

	.portfolio-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent);
		display: flex;
		align-items: flex-end;
		padding: 2rem;
		opacity: 0;
		transition: opacity 0.3s ease;
	}

	.portfolio-item:hover .portfolio-overlay {
		opacity: 1;
	}

	.location-tag {
		color: #ffffff;
		font-weight: 500;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		font-size: 0.9rem;
	}

	/* About Section */
	.about-section {
		padding: 8rem 0;
	}

	.about-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 6rem;
		align-items: center;
	}

	.about-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.about-title {
		font-size: clamp(2rem, 4vw, 3rem);
		font-weight: 300;
		margin: 0 0 2rem 0;
		letter-spacing: -0.02em;
	}

	.about-text {
		font-size: 1.1rem;
		color: #666;
		margin: 0 0 1.5rem 0;
		line-height: 1.8;
	}

	@media (max-width: 768px) {
		.about-grid {
			grid-template-columns: 1fr;
			gap: 3rem;
		}
	}

	/* Newsletter Section */
	.newsletter-section {
		padding: 8rem 0;
		background: #1a1a1a;
		color: #ffffff;
	}

	.newsletter-content {
		text-align: center;
		max-width: 600px;
		margin: 0 auto;
	}

	.newsletter-title {
		font-size: clamp(2rem, 4vw, 3rem);
		font-weight: 300;
		margin: 0 0 1rem 0;
	}

	.newsletter-subtitle {
		font-size: 1.1rem;
		opacity: 0.8;
		margin: 0 0 3rem 0;
	}

	.newsletter-form {
		display: flex;
		gap: 1rem;
		max-width: 500px;
		margin: 0 auto;
	}

	.newsletter-input {
		flex: 1;
		padding: 1rem 1.5rem;
		border: 1px solid rgba(255, 255, 255, 0.2);
		background: rgba(255, 255, 255, 0.05);
		color: #ffffff;
		font-size: 1rem;
		border-radius: 2px;
	}

	.newsletter-input::placeholder {
		color: rgba(255, 255, 255, 0.5);
	}

	.newsletter-button {
		padding: 1rem 2.5rem;
		background: #ffffff;
		color: #1a1a1a;
		border: none;
		font-weight: 600;
		cursor: pointer;
		border-radius: 2px;
		transition: opacity 0.3s ease;
	}

	.newsletter-button:hover {
		opacity: 0.9;
	}

	.success-message {
		padding: 1.5rem;
		background: rgba(76, 175, 80, 0.2);
		border: 1px solid rgba(76, 175, 80, 0.5);
		border-radius: 2px;
		color: #76ff7a;
	}

	@media (max-width: 768px) {
		.newsletter-form {
			flex-direction: column;
		}
	}

	/* Instagram Section */
	.instagram-section {
		padding: 8rem 0;
	}

	.instagram-title {
		font-size: 1.5rem;
		font-weight: 600;
		text-align: center;
		margin: 0 0 3rem 0;
		letter-spacing: 0.02em;
	}

	.instagram-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 1rem;
	}

	.instagram-item {
		aspect-ratio: 1;
		overflow: hidden;
	}

	.instagram-item img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.3s ease;
	}

	.instagram-item:hover img {
		transform: scale(1.05);
	}

	/* Footer */
	.footer {
		background: #1a1a1a;
		color: #ffffff;
		padding: 5rem 0 2rem;
	}

	.footer-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
		gap: 3rem;
		margin-bottom: 3rem;
	}

	.footer-column {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.footer-title {
		font-size: 1.5rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		margin: 0;
	}

	.footer-text {
		opacity: 0.7;
		margin: 0;
	}

	.footer-heading {
		font-size: 0.9rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		margin: 0;
	}

	.footer-column a {
		color: rgba(255, 255, 255, 0.7);
		text-decoration: none;
		transition: opacity 0.3s ease;
	}

	.footer-column a:hover {
		opacity: 1;
	}

	.footer-bottom {
		padding-top: 2rem;
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		text-align: center;
		opacity: 0.5;
		font-size: 0.9rem;
	}
</style>
