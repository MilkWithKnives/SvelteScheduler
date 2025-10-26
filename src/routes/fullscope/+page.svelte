<script lang="ts">
	import { onMount } from 'svelte';
	import ScrollReveal from '$lib/components/ScrollReveal.svelte';
	import ParallaxSection from '$lib/components/ParallaxSection.svelte';
	import { ParallaxScroll } from '$lib/components/ui/ParallaxScroll';
	import ResponsiveImage from '$lib/components/ResponsiveImage.svelte';

	let scrollY = $state(0);
	let scrollProgress = $state(0);
	let videoPlaying = $state(false);
	let mobileMenuOpen = $state(false);
	let mouseX = $state(0);
	let mouseY = $state(0);

	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	const services = [
		{ title: 'Real Estate Photography', description: 'Exceptional property imagery that captivates and sells' },
		{ title: 'Aerial Cinematography', description: 'Stunning perspectives from above' },
		{ title: 'Architectural Video', description: 'Cinematic tours that bring spaces to life' },
		{ title: 'Virtual Staging', description: 'Transform empty spaces into dream homes' },
		{ title: '3D Walkthroughs', description: 'Immersive digital experiences' },
		{ title: 'Corporate Portraiture', description: 'Professional imagery for your brand' }
	];

	// Generate portfolio image paths
	const portfolioImages = Array.from({ length: 16 }, (_, i) => `/portfolio-${i + 1}.jpg`);

	onMount(() => {
		const handleScroll = () => {
			scrollY = window.scrollY;
			const winHeight = document.documentElement.scrollHeight - window.innerHeight;
			scrollProgress = (scrollY / winHeight) * 100;
		};

		const handleMouseMove = (e: MouseEvent) => {
			mouseX = e.clientX;
			mouseY = e.clientY;
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		window.addEventListener('mousemove', handleMouseMove, { passive: true });
		handleScroll(); // Initial call

		return () => {
			window.removeEventListener('scroll', handleScroll);
			window.removeEventListener('mousemove', handleMouseMove);
		};
	});
</script>

<svelte:head>
	<title>Full Scope Media — Premium Real Estate Imagery</title>
</svelte:head>

<div class="luxury-site">
	<!-- Header with Logo -->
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

	<!-- Hero Section -->
	<section class="hero">
		<!-- Parallax Background Layers -->
		<div class="hero-bg-layer layer-1" style="transform: translateY({scrollY * 0.6}px)"></div>
		<div class="hero-bg-layer layer-2" style="transform: translateY({scrollY * 0.4}px)"></div>
		<div class="hero-bg-layer layer-3" style="transform: translateY({scrollY * 0.2}px)"></div>

		<div class="hero-content" style="opacity: {Math.max(0, 1 - scrollY / 600)}; transform: translateY({scrollY * 0.3}px)">
			<p class="hero-label" style="transform: translateY({scrollY * 0.1}px)">Full Scope Media</p>
			<h1 class="hero-title" style="transform: translateY({scrollY * 0.15}px)">
				Elevate your listings.<br />
				<span class="hero-title-accent">Sell faster.</span>
			</h1>
			<p class="hero-subtitle" style="transform: translateY({scrollY * 0.2}px)">
				Premium photography and videography for discerning real estate professionals
			</p>
			<div class="hero-cta" style="transform: translateY({scrollY * 0.25}px)">
				<a href="#portfolio" class="btn-primary magnetic">View Portfolio</a>
				<a href="#contact" class="btn-secondary magnetic">Book a Session</a>
			</div>
		</div>

		<!-- Video Background with Parallax -->
		<div class="hero-bg" style="transform: translateY({scrollY * 0.5}px)">
			<div class="hero-gradient"></div>
		</div>
	</section>

	<!-- Statement Section -->
	<section class="statement">
		<ScrollReveal delay={200}>
			<div class="statement-content">
				<h2 class="statement-title">
					Every property tells a story.<br />
					We make it unforgettable.
				</h2>
			</div>
		</ScrollReveal>
	</section>

	<!-- Featured Work -->
	<section class="featured-work" id="portfolio">
		<div class="container">
			<ScrollReveal delay={100}>
				<div class="section-header">
					<p class="section-label">Portfolio</p>
					<h2 class="section-title">Featured Work</h2>
					<p class="section-description">Browse our collection of stunning real estate photography</p>
				</div>
			</ScrollReveal>
		</div>

		<!-- Parallax Scrolling Gallery -->
		<ParallaxScroll images={portfolioImages} />
	</section>

	<!-- Services -->
	<section class="services" id="services">
		<div class="container">
			<ScrollReveal delay={100}>
				<div class="section-header">
					<p class="section-label">Services</p>
					<h2 class="section-title">Comprehensive Solutions</h2>
				</div>
			</ScrollReveal>

			<div class="services-grid">
				{#each services as service, i}
					<ScrollReveal delay={200 + i * 100}>
						<div class="service-card">
							<h3 class="service-title">{service.title}</h3>
							<p class="service-description">{service.description}</p>
							<a href="#" class="service-link">
								Learn more →
							</a>
						</div>
					</ScrollReveal>
				{/each}
			</div>
		</div>
	</section>

	<!-- Process -->
	<section class="process">
		<div class="container">
			<ScrollReveal delay={100}>
				<div class="section-header">
					<p class="section-label">Process</p>
					<h2 class="section-title">Effortless Excellence</h2>
				</div>
			</ScrollReveal>

			<div class="process-steps">
				<ScrollReveal delay={200}>
					<div class="step">
						<div class="step-number">01</div>
						<h3 class="step-title">Book</h3>
						<p class="step-description">Schedule your session with our simple online booking system</p>
					</div>
				</ScrollReveal>

				<ScrollReveal delay={300}>
					<div class="step">
						<div class="step-number">02</div>
						<h3 class="step-title">Shoot</h3>
						<p class="step-description">Professional team arrives on-site with cutting-edge equipment</p>
					</div>
				</ScrollReveal>

				<ScrollReveal delay={400}>
					<div class="step">
						<div class="step-number">03</div>
						<h3 class="step-title">Deliver</h3>
						<p class="step-description">Receive polished assets within 24 hours via secure download</p>
					</div>
				</ScrollReveal>
			</div>
		</div>
	</section>

	<!-- Testimonial -->
	<section class="testimonial">
		<ScrollReveal delay={200}>
			<div class="testimonial-content">
				<blockquote class="testimonial-quote">
					"Full Scope Media transformed how we present our luxury listings.
					The quality is unmatched, and our properties now sell 40% faster."
				</blockquote>
				<p class="testimonial-author">Sarah Mitchell</p>
				<p class="testimonial-title">Principal Broker, Elite Realty Group</p>
			</div>
		</ScrollReveal>
	</section>

	<!-- CTA -->
	<section class="cta" id="contact">
		<ScrollReveal delay={200}>
			<div class="cta-content">
				<h2 class="cta-title">Ready to elevate your brand?</h2>
				<p class="cta-subtitle">Let's discuss your next project</p>
				<a href="/fullscope/contact" class="btn-primary-large magnetic">Get Started</a>
			</div>
		</ScrollReveal>
	</section>

	<!-- Footer -->
	<footer class="footer">
		<div class="container">
			<div class="footer-content">
				<div class="footer-brand">
					<h3 class="footer-logo">Full Scope Media</h3>
					<p class="footer-tagline">Premium Real Estate Imagery</p>
				</div>
				<div class="footer-links">
					<a href="#services">Services</a>
					<a href="#portfolio">Portfolio</a>
					<a href="#about">About</a>
					<a href="#contact">Contact</a>
				</div>
				<div class="footer-social">
					<a href="#" class="social-link">Instagram</a>
					<a href="#" class="social-link">LinkedIn</a>
					<a href="#" class="social-link">Vimeo</a>
				</div>
			</div>
			<div class="footer-bottom">
				<p>© 2025 Full Scope Media. All rights reserved.</p>
			</div>
		</div>
	</footer>
</div>

<style>
	/* Base Styles */
	:global(html) {
		scroll-behavior: smooth;
	}

	.luxury-site {
		position: relative;
		color: #1d1d1f;
		font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', sans-serif;
		-webkit-font-smoothing: antialiased;
		min-height: 100vh;
		--s: 30px;
		--c1: #f8b195;
		--c2: #355c7d;
		--_g: var(--c2) 4% 14%, var(--c1) 14% 24%, var(--c2) 22% 34%,
			var(--c1) 34% 44%, var(--c2) 44% 56%, var(--c1) 56% 66%, var(--c2) 66% 76%,
			var(--c1) 76% 86%, var(--c2) 86% 96%;
		background: radial-gradient(
				100% 100% at 100% 0,
				var(--c1) 4%,
				var(--_g),
				#0008 96%,
				#0000
			),
			radial-gradient(
					100% 100% at 0 100%,
					#0000,
					#0008 4%,
					var(--_g),
					var(--c1) 96%
				)
				var(--c1);
		background-size: var(--s) var(--s);
	}

	.luxury-site::before {
		content: '';
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background-image: url('/texture-bg.jpg');
		background-size: 800px 800px;
		background-repeat: repeat;
		opacity: 0.08;
		mix-blend-mode: multiply;
		pointer-events: none;
		z-index: 1;
	}

	.luxury-site > * {
		position: relative;
		z-index: 2;
	}

	.container {
		max-width: 1400px;
		margin: 0 auto;
		padding: 0 60px;
	}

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
		background: #ffffff;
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

	/* Hero Section */
	.hero {
		position: relative;
		height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}

	/* Parallax Background Layers */
	.hero-bg-layer {
		position: absolute;
		inset: 0;
		pointer-events: none;
		will-change: transform;
	}

	.hero-bg-layer.layer-1 {
		background: radial-gradient(circle at 30% 50%, rgba(248, 177, 149, 0.15) 0%, transparent 50%);
	}

	.hero-bg-layer.layer-2 {
		background: radial-gradient(circle at 70% 50%, rgba(53, 92, 125, 0.1) 0%, transparent 50%);
	}

	.hero-bg-layer.layer-3 {
		background: radial-gradient(circle at 50% 80%, rgba(248, 177, 149, 0.08) 0%, transparent 60%);
	}

	.hero-content {
		position: relative;
		z-index: 10;
		text-align: center;
		max-width: 1000px;
		padding: 0 40px;
		will-change: transform, opacity;
	}

	.hero-label {
		font-size: 14px;
		font-weight: 500;
		letter-spacing: 2px;
		text-transform: uppercase;
		color: #8e8e93;
		margin-bottom: 24px;
	}

	.hero-title {
		font-size: clamp(48px, 8vw, 96px);
		font-weight: 700;
		line-height: 1.05;
		margin-bottom: 32px;
		letter-spacing: -0.02em;
	}

	.hero-title-accent {
		color: #6e6e73;
	}

	.hero-subtitle {
		font-size: clamp(18px, 2vw, 24px);
		font-weight: 400;
		color: #a1a1a6;
		line-height: 1.5;
		margin-bottom: 48px;
		max-width: 700px;
		margin-left: auto;
		margin-right: auto;
	}

	.hero-cta {
		display: flex;
		gap: 16px;
		justify-content: center;
		flex-wrap: wrap;
	}

	.hero-bg {
		position: absolute;
		inset: 0;
		z-index: 1;
	}

	.hero-gradient {
		position: absolute;
		inset: 0;
		background: radial-gradient(ellipse at center, rgba(29, 29, 31, 0) 0%, rgba(0, 0, 0, 1) 100%);
	}

	/* Buttons */
	.btn-primary {
		display: inline-block;
		padding: 16px 40px;
		background: #ffffff;
		color: #000000;
		border-radius: 100px;
		font-size: 17px;
		font-weight: 500;
		text-decoration: none;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.btn-primary:hover {
		background: #f5f5f7;
		transform: translateY(-2px);
		box-shadow: 0 10px 40px rgba(255, 255, 255, 0.15);
	}

	.btn-secondary {
		display: inline-block;
		padding: 16px 40px;
		background: transparent;
		color: #1d1d1f;
		border: 1px solid rgba(255, 255, 255, 0.2);
		border-radius: 100px;
		font-size: 17px;
		font-weight: 500;
		text-decoration: none;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.btn-secondary:hover {
		border-color: rgba(255, 255, 255, 0.4);
		background: rgba(255, 255, 255, 0.05);
	}

	.btn-primary-large {
		display: inline-block;
		padding: 20px 56px;
		background: #ffffff;
		color: #000000;
		border-radius: 100px;
		font-size: 21px;
		font-weight: 600;
		text-decoration: none;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.btn-primary-large:hover {
		background: #f5f5f7;
		transform: translateY(-2px);
		box-shadow: 0 15px 60px rgba(255, 255, 255, 0.2);
	}

	/* Magnetic Button Effect */
	.magnetic {
		position: relative;
		transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.magnetic:hover {
		transform: translateY(-4px) scale(1.05);
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
	}

	.magnetic:active {
		transform: translateY(-2px) scale(1.02);
	}

	/* Statement Section */
	.statement {
		padding: 200px 40px;
		background: #ffffff;
	}

	.statement-content {
		max-width: 1200px;
		margin: 0 auto;
		text-align: center;
	}

	.statement-title {
		font-size: clamp(36px, 5vw, 72px);
		font-weight: 600;
		line-height: 1.15;
		letter-spacing: -0.015em;
		color: #6e6e73;
	}

	/* Section Headers */
	.section-header {
		margin-bottom: 80px;
	}

	.section-label {
		font-size: 14px;
		font-weight: 500;
		letter-spacing: 2px;
		text-transform: uppercase;
		color: #8e8e93;
		margin-bottom: 16px;
	}

	.section-title {
		font-size: clamp(40px, 5vw, 64px);
		font-weight: 700;
		letter-spacing: -0.02em;
		color: #6e6e73;
	}

	.section-description {
		font-size: 18px;
		color: #8e8e93;
		margin-top: 16px;
		text-align: center;
	}

	/* Featured Work */
	.featured-work {
		padding: 160px 0;
		background: #ffffff;
	}

	.work-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
		gap: 24px;
	}

	.work-item {
		position: relative;
		overflow: hidden;
		border-radius: 24px;
		cursor: pointer;
		aspect-ratio: 16/10;
		transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
	}

	/* Neumorphic Effect */
	.work-item.neumorphic {
		background: #f0f0f3;
		box-shadow:
			12px 12px 24px rgba(163, 177, 198, 0.6),
			-12px -12px 24px rgba(255, 255, 255, 0.5);
		transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.work-item.neumorphic:hover {
		box-shadow:
			6px 6px 12px rgba(163, 177, 198, 0.4),
			-6px -6px 12px rgba(255, 255, 255, 0.3),
			inset 2px 2px 4px rgba(163, 177, 198, 0.2),
			inset -2px -2px 4px rgba(255, 255, 255, 0.2);
		transform: translateY(-4px);
	}

	.work-item-large {
		grid-column: span 2;
		aspect-ratio: 21/9;
	}

	.work-item-wide {
		grid-column: span 2;
		aspect-ratio: 21/9;
	}

	.work-image {
		position: relative;
		width: 100%;
		height: 100%;
		overflow: hidden;
		border-radius: 20px;
	}

	.portfolio-img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.work-item:hover .portfolio-img {
		transform: scale(1.08);
	}

	.work-info {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		padding: 32px;
		background: linear-gradient(to top, rgba(240, 240, 243, 0.95), transparent);
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
	}

	.work-title {
		font-size: 28px;
		font-weight: 600;
		margin-bottom: 8px;
		color: #2d2d2f;
		text-shadow: 1px 1px 2px rgba(255, 255, 255, 0.8);
	}

	.work-category {
		font-size: 15px;
		color: #6e6e73;
		font-weight: 500;
		text-shadow: 1px 1px 2px rgba(255, 255, 255, 0.5);
	}

	/* Services */
	.services {
		padding: 160px 0;
		background: #ffffff;
	}

	.services-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
		gap: 2px;
		background: rgba(255, 255, 255, 0.05);
	}

	.service-card {
		background: #ffffff;
		padding: 60px 40px;
		transition: background 0.3s ease;
	}

	.service-card:hover {
		background: #0a0a0a;
	}

	.service-title {
		font-size: 24px;
		font-weight: 600;
		margin-bottom: 16px;
		color: #1d1d1f;
	}

	.service-description {
		font-size: 17px;
		line-height: 1.5;
		color: #a1a1a6;
		margin-bottom: 24px;
	}

	.service-link {
		color: #1d1d1f;
		text-decoration: none;
		font-size: 17px;
		font-weight: 500;
		display: inline-flex;
		align-items: center;
		transition: opacity 0.3s ease;
	}

	.service-link:hover {
		opacity: 0.7;
	}

	/* Process */
	.process {
		padding: 160px 0;
		background: #ffffff;
	}

	.process-steps {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 60px;
	}

	.step {
		text-align: center;
	}

	.step-number {
		font-size: 14px;
		font-weight: 600;
		letter-spacing: 2px;
		color: #6e6e73;
		margin-bottom: 24px;
	}

	.step-title {
		font-size: 32px;
		font-weight: 600;
		margin-bottom: 16px;
		color: #1d1d1f;
	}

	.step-description {
		font-size: 17px;
		line-height: 1.5;
		color: #a1a1a6;
	}

	/* Testimonial */
	.testimonial {
		padding: 200px 40px;
		background: #ffffff;
	}

	.testimonial-content {
		max-width: 900px;
		margin: 0 auto;
		text-align: center;
	}

	.testimonial-quote {
		font-size: clamp(24px, 3vw, 36px);
		font-weight: 500;
		line-height: 1.4;
		color: #6e6e73;
		margin-bottom: 40px;
		font-style: italic;
	}

	.testimonial-author {
		font-size: 19px;
		font-weight: 600;
		color: #1d1d1f;
		margin-bottom: 8px;
	}

	.testimonial-title {
		font-size: 15px;
		color: #8e8e93;
	}

	/* CTA */
	.cta {
		padding: 200px 40px;
		background: #ffffff;
	}

	.cta-content {
		text-align: center;
		max-width: 800px;
		margin: 0 auto;
	}

	.cta-title {
		font-size: clamp(40px, 5vw, 64px);
		font-weight: 700;
		margin-bottom: 24px;
		letter-spacing: -0.02em;
	}

	.cta-subtitle {
		font-size: 21px;
		color: #a1a1a6;
		margin-bottom: 48px;
	}

	/* Footer */
	.footer {
		background: #ffffff;
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		padding: 60px 0 40px;
	}

	.footer-content {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
		gap: 40px;
		margin-bottom: 40px;
	}

	.footer-logo {
		font-size: 21px;
		font-weight: 600;
		margin-bottom: 8px;
	}

	.footer-tagline {
		font-size: 14px;
		color: #8e8e93;
	}

	.footer-links, .footer-social {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.footer-links a, .footer-social a {
		color: #a1a1a6;
		text-decoration: none;
		font-size: 15px;
		transition: color 0.3s ease;
	}

	.footer-links a:hover, .footer-social a:hover {
		color: #1d1d1f;
	}

	.footer-bottom {
		text-align: center;
		padding-top: 40px;
		border-top: 1px solid rgba(255, 255, 255, 0.1);
	}

	.footer-bottom p {
		font-size: 14px;
		color: #6e6e73;
	}

	/* Responsive */
	@media (max-width: 768px) {
		.container {
			padding: 0 24px;
		}

		.header-container {
			padding: 16px 24px;
		}

		.logo {
			height: 80px;
		}

		.main-nav {
			gap: 20px;
		}

		.main-nav a {
			font-size: 15px;
		}

		.contact-btn {
			padding: 8px 20px;
			font-size: 15px;
		}

		.work-item-large,
		.work-item-wide {
			grid-column: span 1;
		}

		.work-grid {
			grid-template-columns: 1fr;
		}

		.services-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 480px) {
		.main-nav a:not(.contact-btn) {
			display: none;
		}

		.header-container {
			padding: 12px 20px;
		}

		.logo {
			height: 60px;
		}
	}
</style>
