<script lang="ts">
	import { onMount } from 'svelte';

	let scrollY = $state(0);
	let mobileMenuOpen = $state(false);
	let emailSubmitted = $state(false);
	let email = $state('');

	onMount(() => {
		const handleScroll = () => {
			scrollY = window.scrollY;
		};

		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	});

	const toggleMenu = () => {
		mobileMenuOpen = !mobileMenuOpen;
	};

	const handleSubmit = (e: Event) => {
		e.preventDefault();
		emailSubmitted = true;
		setTimeout(() => {
			emailSubmitted = false;
			email = '';
		}, 3000);
	};

	const services = [
		{
			title: 'Real Estate Photography',
			description:
				'Professional interior and exterior photography that showcases properties in their best light. High-resolution images optimized for MLS listings, websites, and marketing materials.',
			image: '/Users/papichulo/Downloads/2670-spring-grove-dr-brighton-mi-48114/images-for-printing/42-print-_RGC9272.jpg'
		},
		{
			title: 'Aerial Drone Photography',
			description:
				'Stunning aerial perspectives that capture the full scope of properties and their surroundings. FAA-certified pilot with professional-grade equipment.',
			image: '/Users/papichulo/Downloads/2670-spring-grove-dr-brighton-mi-48114/images-for-printing/27-print-_RGC0179 ryan c.jpg'
		},
		{
			title: 'Twilight Photography',
			description:
				'Dramatic golden hour and twilight shots that make listings stand out. Perfect for luxury properties and creating emotional connection with potential buyers.',
			image: '/Users/papichulo/Downloads/2670-spring-grove-dr-brighton-mi-48114/images-for-printing/16-print-_RGC0364.jpg'
		}
	];

	const portfolio = [
		{
			title: 'Waterfront Estate',
			location: 'Brighton, MI',
			type: 'Exterior + Aerial',
			category: 'Luxury Home',
			image: '/Users/papichulo/Downloads/2670-spring-grove-dr-brighton-mi-48114/images-for-printing/16-print-_RGC0364.jpg'
		},
		{
			title: 'Forest Retreat',
			location: 'Ann Arbor, MI',
			type: 'Aerial + Nature',
			category: 'Residential',
			image: '/Users/papichulo/Downloads/2670-spring-grove-dr-brighton-mi-48114/images-for-printing/27-print-_RGC0179 ryan c.jpg'
		},
		{
			title: 'Modern Entrance',
			location: 'Northville, MI',
			type: 'Architectural',
			category: 'Contemporary',
			image: '/Users/papichulo/Downloads/2670-spring-grove-dr-brighton-mi-48114/images-for-printing/42-print-_RGC9272.jpg'
		}
	];

	const packages = [
		{
			name: 'Starter',
			price: '$199',
			features: [
				'Up to 20 high-resolution photos',
				'Interior & exterior shots',
				'Basic editing & color correction',
				'24-hour delivery',
				'MLS-ready format'
			]
		},
		{
			name: 'Professional',
			price: '$349',
			features: [
				'Up to 40 high-resolution photos',
				'Interior, exterior & aerial drone',
				'Advanced editing & HDR',
				'Same-day delivery',
				'Virtual tour integration'
			],
			popular: true
		},
		{
			name: 'Premium',
			price: '$599',
			features: [
				'Unlimited photos',
				'Full property coverage + drone',
				'Twilight photography session',
				'4-hour delivery',
				'Full marketing package'
			]
		}
	];

	const testimonials = [
		{
			quote:
				'The photos were absolutely stunning! My listings sell 40% faster since I started working with this photographer. Highly recommended for any agent.',
			author: 'Jennifer Martinez',
			role: 'Realtor, Keller Williams'
		},
		{
			quote:
				'Professional, punctual, and the quality is unmatched. The aerial shots really make my luxury listings stand out from the competition.',
			author: 'David Thompson',
			role: 'Luxury Property Specialist'
		},
		{
			quote:
				'Best investment I've made in my real estate business. The twilight shots are absolutely magical and clients always comment on them.',
			author: 'Sarah Chen',
			role: 'RE/MAX Agent'
		}
	];
</script>

<svelte:head>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<!-- Navigation -->
<nav class="nav" class:scrolled={scrollY > 50}>
	<div class="nav-container">
		<div class="nav-logo">Full Scope Media</div>

		<!-- Desktop Menu -->
		<div class="nav-menu">
			<a href="#portfolio" class="nav-link">Portfolio</a>
			<a href="#services" class="nav-link">Services</a>
			<a href="#packages" class="nav-link">Pricing</a>
			<a href="#about" class="nav-link">About</a>
			<a href="#contact" class="nav-link">Book Now</a>
		</div>

		<!-- Mobile Hamburger -->
		<button class="hamburger" onclick={toggleMenu} aria-label="Toggle menu">
			<span class="line" class:open={mobileMenuOpen}></span>
			<span class="line" class:open={mobileMenuOpen}></span>
			<span class="line" class:open={mobileMenuOpen}></span>
		</button>
	</div>

	<!-- Mobile Menu -->
	{#if mobileMenuOpen}
		<div class="mobile-menu">
			<a href="#portfolio" class="mobile-link" onclick={toggleMenu}>Portfolio</a>
			<a href="#services" class="mobile-link" onclick={toggleMenu}>Services</a>
			<a href="#packages" class="mobile-link" onclick={toggleMenu}>Pricing</a>
			<a href="#about" class="mobile-link" onclick={toggleMenu}>About</a>
			<a href="#contact" class="mobile-link" onclick={toggleMenu}>Book Now</a>
		</div>
	{/if}
</nav>

<!-- Hero Section -->
<section class="hero">
	<div class="hero-gradient"></div>
	<div class="hero-content">
		<h1 class="hero-title">Professional Real Estate Photography</h1>
		<p class="hero-subtitle">
			Stunning imagery that sells properties faster. Serving realtors and brokers across Michigan with premium photography, aerial drone, and twilight services.
		</p>
		<a href="#portfolio" class="hero-cta">View Portfolio</a>
	</div>
</section>

<!-- Services Section -->
<section class="features" id="services">
	{#each services as service, i}
		<div class="feature" class:reverse={i % 2 === 1}>
			<div class="feature-content">
				<h2 class="feature-title">{service.title}</h2>
				<p class="feature-description">{service.description}</p>
				<a href="#contact" class="feature-link">Book This Service →</a>
			</div>
			<div class="feature-image">
				<img src={service.image} alt={service.title} />
			</div>
		</div>
	{/each}
</section>

<!-- Portfolio Grid -->
<section class="properties" id="portfolio">
	<div class="properties-header">
		<h2 class="section-title">Recent Work</h2>
		<p class="section-subtitle">
			Browse through our portfolio of stunning real estate photography from across Michigan
		</p>
	</div>

	<div class="properties-grid">
		{#each portfolio as item}
			<div class="property-card">
				<div class="property-image">
					<img src={item.image} alt={item.title} />
					<div class="property-price">{item.category}</div>
				</div>
				<div class="property-content">
					<h3 class="property-title">{item.title}</h3>
					<p class="property-location">{item.location}</p>
					<div class="property-meta">
						<span>{item.type}</span>
					</div>
				</div>
			</div>
		{/each}
	</div>
</section>

<!-- Packages/Pricing Section -->
<section class="packages" id="packages">
	<div class="packages-header">
		<h2 class="section-title">Transparent Pricing</h2>
		<p class="section-subtitle">
			Choose the package that fits your needs. All packages include professional editing and quick turnaround.
		</p>
	</div>

	<div class="packages-grid">
		{#each packages as pkg}
			<div class="package-card" class:popular={pkg.popular}>
				{#if pkg.popular}
					<div class="popular-badge">Most Popular</div>
				{/if}
				<h3 class="package-name">{pkg.name}</h3>
				<div class="package-price">{pkg.price}</div>
				<ul class="package-features">
					{#each pkg.features as feature}
						<li>{feature}</li>
					{/each}
				</ul>
				<a href="#contact" class="package-cta">Select Package</a>
			</div>
		{/each}
	</div>
</section>

<!-- About Section -->
<section class="about" id="about">
	<div class="about-container">
		<div class="about-content">
			<h2 class="about-title">Professional Photographer, Local Expert</h2>
			<p class="about-text">
				I specialize in real estate photography with a focus on capturing properties in their best light.
				With years of experience working with top realtors and brokers across Michigan, I understand what
				it takes to make listings stand out in today's competitive market.
			</p>
			<p class="about-text">
				Every shoot is approached with attention to detail and a commitment to delivering stunning images
				that help properties sell faster. From interior shots to aerial drone photography, I provide the
				complete visual package your listings deserve.
			</p>
			<a href="#contact" class="about-cta">Let's Work Together</a>
		</div>
		<div class="about-stats">
			<div class="stat">
				<div class="stat-number">1000+</div>
				<div class="stat-label">Properties Shot</div>
			</div>
			<div class="stat">
				<div class="stat-number">24hr</div>
				<div class="stat-label">Avg. Turnaround</div>
			</div>
			<div class="stat">
				<div class="stat-number">100%</div>
				<div class="stat-label">Satisfaction Rate</div>
			</div>
		</div>
	</div>
</section>

<!-- Testimonials -->
<section class="testimonials">
	<h2 class="section-title">Trusted by Top Realtors</h2>
	<div class="testimonials-grid">
		{#each testimonials as testimonial}
			<div class="testimonial-card">
				<p class="testimonial-quote">"{testimonial.quote}"</p>
				<div class="testimonial-author">
					<div class="testimonial-name">{testimonial.author}</div>
					<div class="testimonial-role">{testimonial.role}</div>
				</div>
			</div>
		{/each}
	</div>
</section>

<!-- Contact/Booking -->
<section class="contact" id="contact">
	<div class="contact-container">
		<h2 class="contact-title">Ready to Book Your Shoot?</h2>
		<p class="contact-subtitle">
			Get in touch to schedule your photography session. Quick turnaround guaranteed.
		</p>

		{#if emailSubmitted}
			<div class="success-message">Thanks! I'll get back to you within 24 hours.</div>
		{:else}
			<form class="contact-form" onsubmit={handleSubmit}>
				<input
					type="email"
					bind:value={email}
					placeholder="Enter your email to get started"
					required
					class="contact-input"
				/>
				<button type="submit" class="contact-button">Request Quote</button>
			</form>
		{/if}
	</div>
</section>

<!-- Footer -->
<footer class="footer">
	<div class="footer-container">
		<div class="footer-section">
			<h3 class="footer-title">Full Scope Media</h3>
			<p class="footer-text">Professional real estate photography that sells.</p>
		</div>

		<div class="footer-section">
			<h4 class="footer-heading">Services</h4>
			<a href="#services" class="footer-link">Photography</a>
			<a href="#services" class="footer-link">Aerial Drone</a>
			<a href="#services" class="footer-link">Twilight Shoots</a>
		</div>

		<div class="footer-section">
			<h4 class="footer-heading">Info</h4>
			<a href="#packages" class="footer-link">Pricing</a>
			<a href="#portfolio" class="footer-link">Portfolio</a>
			<a href="#contact" class="footer-link">Book Now</a>
		</div>

		<div class="footer-section">
			<h4 class="footer-heading">Connect</h4>
			<a href="#instagram" class="footer-link">Instagram</a>
			<a href="#facebook" class="footer-link">Facebook</a>
			<a href="mailto:contact@fullscopemedia.com" class="footer-link">Email</a>
		</div>
	</div>

	<div class="footer-bottom">
		<p>&copy; 2025 Full Scope Media. All rights reserved. Serving Michigan realtors and brokers.</p>
	</div>
</footer>

<!-- Fixed CTA Button -->
<a href="#contact" class="fixed-cta">Book a Shoot</a>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
		font-family: 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
		-webkit-font-smoothing: antialiased;
		background: #ffffff;
		color: #000000;
	}

	/* Navigation */
	.nav {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 100;
		background: rgba(255, 255, 255, 0.8);
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
		transition: all 0.3s ease;
		border-bottom: 1px solid transparent;
	}

	.nav.scrolled {
		background: rgba(255, 255, 255, 0.95);
		border-bottom: 1px solid rgba(0, 0, 0, 0.1);
	}

	.nav-container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 40px;
		height: 64px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.nav-logo {
		font-size: 24px;
		font-weight: 700;
		letter-spacing: -0.03em;
		color: #000000;
	}

	.nav-menu {
		display: flex;
		gap: 40px;
		align-items: center;
	}

	.nav-link {
		color: #000000;
		text-decoration: none;
		font-weight: 500;
		font-size: 16px;
		transition: color 0.2s ease;
		position: relative;
	}

	.nav-link:hover {
		color: #0099ff;
	}

	.nav-link::after {
		content: '';
		position: absolute;
		bottom: -4px;
		left: 0;
		width: 0;
		height: 2px;
		background: #0099ff;
		transition: width 0.3s ease;
	}

	.nav-link:hover::after {
		width: 100%;
	}

	.hamburger {
		display: none;
		flex-direction: column;
		gap: 6px;
		background: none;
		border: none;
		cursor: pointer;
		padding: 8px;
	}

	.line {
		width: 24px;
		height: 2px;
		background: #000000;
		transition: all 0.3s ease;
		will-change: transform;
	}

	.line.open:nth-child(1) {
		transform: rotate(45deg) translate(8px, 8px);
	}

	.line.open:nth-child(2) {
		opacity: 0;
	}

	.line.open:nth-child(3) {
		transform: rotate(-45deg) translate(7px, -7px);
	}

	.mobile-menu {
		display: none;
		flex-direction: column;
		padding: 20px 40px;
		background: rgba(255, 255, 255, 0.98);
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
		border-top: 1px solid rgba(0, 0, 0, 0.1);
	}

	.mobile-link {
		padding: 16px 0;
		color: #000000;
		text-decoration: none;
		font-weight: 500;
		font-size: 18px;
		border-bottom: 1px solid rgba(0, 0, 0, 0.05);
		transition: color 0.2s ease;
	}

	.mobile-link:hover {
		color: #0099ff;
	}

	/* Hero Section */
	.hero {
		position: relative;
		height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		overflow: hidden;
	}

	.hero-gradient {
		position: absolute;
		inset: 0;
		background: radial-gradient(circle at 30% 50%, rgba(102, 126, 234, 0.3) 0%, transparent 70%),
			radial-gradient(circle at 70% 50%, rgba(118, 75, 162, 0.3) 0%, transparent 70%);
		animation: pulse 8s ease-in-out infinite;
	}

	@keyframes pulse {
		0%,
		100% {
			opacity: 1;
		}
		50% {
			opacity: 0.8;
		}
	}

	.hero-content {
		position: relative;
		z-index: 1;
		text-align: center;
		color: white;
		max-width: 900px;
		padding: 0 40px;
	}

	.hero-title {
		font-size: 64px;
		font-weight: 700;
		letter-spacing: -0.05em;
		margin: 0 0 24px 0;
		line-height: 1.1;
		animation: fadeInUp 0.8s ease-out;
	}

	.hero-subtitle {
		font-size: 20px;
		font-weight: 400;
		margin: 0 0 40px 0;
		opacity: 0.95;
		line-height: 1.6;
		animation: fadeInUp 0.8s ease-out 0.2s both;
	}

	.hero-cta {
		display: inline-block;
		padding: 16px 40px;
		background: #0099ff;
		color: white;
		text-decoration: none;
		font-weight: 600;
		font-size: 16px;
		border-radius: 8px;
		transition: all 0.3s ease;
		animation: fadeInUp 0.8s ease-out 0.4s both;
		will-change: transform;
	}

	.hero-cta:hover {
		background: #0088ee;
		transform: translateY(-2px);
		box-shadow: 0 8px 24px rgba(0, 153, 255, 0.3);
	}

	@keyframes fadeInUp {
		from {
			opacity: 0;
			transform: translateY(30px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	/* Features Section */
	.features {
		max-width: 1200px;
		margin: 0 auto;
		padding: 160px 40px;
	}

	.feature {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 80px;
		align-items: center;
		margin-bottom: 160px;
	}

	.feature:last-child {
		margin-bottom: 0;
	}

	.feature.reverse {
		direction: rtl;
	}

	.feature.reverse > * {
		direction: ltr;
	}

	.feature-content {
		max-width: 500px;
	}

	.feature-title {
		font-size: 48px;
		font-weight: 700;
		letter-spacing: -0.03em;
		margin: 0 0 24px 0;
		line-height: 1.1;
	}

	.feature-description {
		font-size: 18px;
		line-height: 1.7;
		color: #333333;
		margin: 0 0 32px 0;
	}

	.feature-link {
		color: #0099ff;
		text-decoration: none;
		font-weight: 600;
		font-size: 16px;
		transition: all 0.2s ease;
		display: inline-block;
		will-change: transform;
	}

	.feature-link:hover {
		transform: translateX(4px);
	}

	.feature-image {
		width: 100%;
		height: 500px;
		border-radius: 16px;
		overflow: hidden;
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
		transition: transform 0.4s ease;
		will-change: transform;
	}

	.feature-image:hover {
		transform: scale(1.02);
	}

	.feature-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	/* Properties Grid */
	.properties {
		background: #f9fafb;
		padding: 160px 40px;
	}

	.properties-header {
		max-width: 1200px;
		margin: 0 auto 80px auto;
		text-align: center;
	}

	.section-title {
		font-size: 48px;
		font-weight: 700;
		letter-spacing: -0.03em;
		margin: 0 0 16px 0;
	}

	.section-subtitle {
		font-size: 18px;
		color: #666666;
		margin: 0;
	}

	.properties-grid {
		max-width: 1200px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 40px;
	}

	.property-card {
		background: white;
		border-radius: 16px;
		overflow: hidden;
		transition: all 0.3s ease;
		cursor: pointer;
		will-change: transform;
	}

	.property-card:hover {
		transform: translateY(-8px);
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
	}

	.property-image {
		position: relative;
		width: 100%;
		height: 300px;
		overflow: hidden;
	}

	.property-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.4s ease;
		will-change: transform;
	}

	.property-card:hover .property-image img {
		transform: scale(1.1);
	}

	.property-price {
		position: absolute;
		top: 16px;
		right: 16px;
		background: rgba(255, 255, 255, 0.95);
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
		padding: 8px 16px;
		border-radius: 8px;
		font-weight: 700;
		font-size: 18px;
	}

	.property-content {
		padding: 24px;
	}

	.property-title {
		font-size: 24px;
		font-weight: 600;
		margin: 0 0 8px 0;
	}

	.property-location {
		color: #666666;
		margin: 0 0 16px 0;
		font-size: 14px;
	}

	.property-meta {
		display: flex;
		gap: 12px;
		color: #999999;
		font-size: 14px;
	}

	/* Packages Section */
	.packages {
		background: #ffffff;
		padding: 160px 40px;
	}

	.packages-header {
		max-width: 1200px;
		margin: 0 auto 80px auto;
		text-align: center;
	}

	.packages-grid {
		max-width: 1200px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 40px;
	}

	.package-card {
		background: white;
		border: 2px solid #eeeeee;
		border-radius: 16px;
		padding: 40px;
		transition: all 0.3s ease;
		position: relative;
		will-change: transform;
	}

	.package-card:hover {
		transform: translateY(-8px);
		border-color: #0099ff;
		box-shadow: 0 20px 60px rgba(0, 153, 255, 0.15);
	}

	.package-card.popular {
		border-color: #0099ff;
		background: linear-gradient(135deg, rgba(0, 153, 255, 0.05) 0%, rgba(0, 153, 255, 0.02) 100%);
	}

	.popular-badge {
		position: absolute;
		top: -12px;
		left: 50%;
		transform: translateX(-50%);
		background: #0099ff;
		color: white;
		padding: 6px 20px;
		border-radius: 20px;
		font-size: 12px;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.package-name {
		font-size: 24px;
		font-weight: 700;
		margin: 0 0 16px 0;
		text-align: center;
	}

	.package-price {
		font-size: 48px;
		font-weight: 700;
		letter-spacing: -0.03em;
		color: #0099ff;
		text-align: center;
		margin-bottom: 32px;
	}

	.package-features {
		list-style: none;
		padding: 0;
		margin: 0 0 32px 0;
	}

	.package-features li {
		padding: 12px 0;
		border-bottom: 1px solid #eeeeee;
		font-size: 16px;
		color: #333333;
		position: relative;
		padding-left: 28px;
	}

	.package-features li:last-child {
		border-bottom: none;
	}

	.package-features li::before {
		content: '✓';
		position: absolute;
		left: 0;
		color: #0099ff;
		font-weight: 700;
	}

	.package-cta {
		display: block;
		width: 100%;
		padding: 16px 32px;
		background: #000000;
		color: white;
		text-decoration: none;
		font-weight: 600;
		font-size: 16px;
		border-radius: 8px;
		transition: all 0.3s ease;
		text-align: center;
		will-change: transform;
	}

	.package-cta:hover {
		background: #333333;
		transform: translateY(-2px);
	}

	.package-card.popular .package-cta {
		background: #0099ff;
	}

	.package-card.popular .package-cta:hover {
		background: #0088ee;
	}

	/* About Section */
	.about {
		max-width: 1200px;
		margin: 0 auto;
		padding: 160px 40px;
	}

	.about-container {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 80px;
		align-items: center;
	}

	.about-title {
		font-size: 48px;
		font-weight: 700;
		letter-spacing: -0.03em;
		margin: 0 0 32px 0;
		line-height: 1.1;
	}

	.about-text {
		font-size: 18px;
		line-height: 1.7;
		color: #333333;
		margin: 0 0 24px 0;
	}

	.about-cta {
		display: inline-block;
		padding: 16px 40px;
		background: #000000;
		color: white;
		text-decoration: none;
		font-weight: 600;
		font-size: 16px;
		border-radius: 8px;
		transition: all 0.3s ease;
		margin-top: 16px;
		will-change: transform;
	}

	.about-cta:hover {
		background: #333333;
		transform: translateY(-2px);
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
	}

	.about-stats {
		display: grid;
		grid-template-columns: 1fr;
		gap: 48px;
	}

	.stat {
		text-align: center;
		padding: 40px;
		background: #f9fafb;
		border-radius: 16px;
	}

	.stat-number {
		font-size: 64px;
		font-weight: 700;
		letter-spacing: -0.05em;
		color: #0099ff;
		margin-bottom: 8px;
	}

	.stat-label {
		font-size: 16px;
		color: #666666;
		font-weight: 500;
	}

	/* Testimonials */
	.testimonials {
		background: #f9fafb;
		padding: 160px 40px;
	}

	.testimonials .section-title {
		text-align: center;
		margin-bottom: 80px;
	}

	.testimonials-grid {
		max-width: 1200px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 40px;
	}

	.testimonial-card {
		background: white;
		padding: 40px;
		border-radius: 16px;
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
		transition: all 0.3s ease;
		will-change: transform;
	}

	.testimonial-card:hover {
		transform: translateY(-4px);
		box-shadow: 0 12px 40px rgba(0, 0, 0, 0.1);
	}

	.testimonial-quote {
		font-size: 18px;
		line-height: 1.6;
		color: #333333;
		margin: 0 0 24px 0;
		font-style: italic;
	}

	.testimonial-author {
		border-top: 1px solid #eeeeee;
		padding-top: 16px;
	}

	.testimonial-name {
		font-weight: 600;
		font-size: 16px;
		margin-bottom: 4px;
	}

	.testimonial-role {
		font-size: 14px;
		color: #999999;
	}

	/* Contact Section */
	.contact {
		max-width: 600px;
		margin: 0 auto;
		padding: 160px 40px;
		text-align: center;
	}

	.contact-title {
		font-size: 48px;
		font-weight: 700;
		letter-spacing: -0.03em;
		margin: 0 0 16px 0;
	}

	.contact-subtitle {
		font-size: 18px;
		color: #666666;
		margin: 0 0 40px 0;
	}

	.contact-form {
		display: flex;
		gap: 12px;
		max-width: 500px;
		margin: 0 auto;
	}

	.contact-input {
		flex: 1;
		padding: 16px 24px;
		border: 2px solid #eeeeee;
		border-radius: 8px;
		font-size: 16px;
		font-family: 'Manrope', sans-serif;
		transition: border-color 0.2s ease;
	}

	.contact-input:focus {
		outline: none;
		border-color: #0099ff;
	}

	.contact-button {
		padding: 16px 32px;
		background: #0099ff;
		color: white;
		border: none;
		border-radius: 8px;
		font-weight: 600;
		font-size: 16px;
		font-family: 'Manrope', sans-serif;
		cursor: pointer;
		transition: all 0.3s ease;
		will-change: transform;
	}

	.contact-button:hover {
		background: #0088ee;
		transform: translateY(-2px);
	}

	.success-message {
		padding: 20px 32px;
		background: #d4edda;
		color: #155724;
		border-radius: 8px;
		font-weight: 500;
	}

	/* Footer */
	.footer {
		background: #000000;
		color: white;
		padding: 80px 40px 40px 40px;
	}

	.footer-container {
		max-width: 1200px;
		margin: 0 auto 60px auto;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 60px;
	}

	.footer-title {
		font-size: 24px;
		font-weight: 700;
		margin: 0 0 16px 0;
	}

	.footer-text {
		color: #999999;
		margin: 0;
		font-size: 14px;
	}

	.footer-heading {
		font-size: 14px;
		font-weight: 600;
		margin: 0 0 16px 0;
		text-transform: uppercase;
		letter-spacing: 0.1em;
	}

	.footer-section {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.footer-link {
		color: #999999;
		text-decoration: none;
		font-size: 14px;
		transition: color 0.2s ease;
	}

	.footer-link:hover {
		color: #0099ff;
	}

	.footer-bottom {
		max-width: 1200px;
		margin: 0 auto;
		padding-top: 40px;
		border-top: 1px solid #333333;
		text-align: center;
		color: #666666;
		font-size: 14px;
	}

	/* Fixed CTA Button */
	.fixed-cta {
		position: fixed;
		bottom: 40px;
		right: 40px;
		z-index: 50;
		padding: 16px 32px;
		background: #0099ff;
		color: white;
		text-decoration: none;
		font-weight: 600;
		font-size: 16px;
		border-radius: 50px;
		box-shadow: 0 8px 24px rgba(0, 153, 255, 0.3);
		transition: all 0.3s ease;
		will-change: transform;
	}

	.fixed-cta:hover {
		background: #0088ee;
		transform: translateY(-2px);
		box-shadow: 0 12px 32px rgba(0, 153, 255, 0.4);
	}

	/* Responsive Design */
	@media (max-width: 1024px) {
		.hero-title {
			font-size: 48px;
		}

		.feature {
			gap: 60px;
			margin-bottom: 120px;
		}

		.feature-title {
			font-size: 40px;
		}

		.properties-grid {
			grid-template-columns: repeat(2, 1fr);
		}

		.testimonials-grid {
			grid-template-columns: repeat(2, 1fr);
		}

		.about-container {
			gap: 60px;
		}
	}

	@media (max-width: 810px) {
		.nav-menu {
			display: none;
		}

		.hamburger {
			display: flex;
		}

		.mobile-menu {
			display: flex;
		}

		.hero-title {
			font-size: 40px;
		}

		.hero-subtitle {
			font-size: 18px;
		}

		.feature {
			grid-template-columns: 1fr;
			gap: 40px;
			margin-bottom: 80px;
		}

		.feature.reverse {
			direction: ltr;
		}

		.feature-image {
			height: 400px;
		}

		.properties-grid {
			grid-template-columns: 1fr;
		}

		.about-container {
			grid-template-columns: 1fr;
			gap: 60px;
		}

		.testimonials-grid {
			grid-template-columns: 1fr;
		}

		.footer-container {
			grid-template-columns: repeat(2, 1fr);
			gap: 40px;
		}

		.fixed-cta {
			bottom: 20px;
			right: 20px;
			padding: 14px 24px;
			font-size: 14px;
		}
	}

	@media (max-width: 390px) {
		.nav-container {
			padding: 0 20px;
		}

		.hero {
			height: 80vh;
		}

		.hero-content {
			padding: 0 20px;
		}

		.hero-title {
			font-size: 32px;
		}

		.hero-subtitle {
			font-size: 16px;
		}

		.features {
			padding: 80px 20px;
		}

		.feature {
			margin-bottom: 60px;
		}

		.feature-title {
			font-size: 32px;
		}

		.feature-description {
			font-size: 16px;
		}

		.feature-image {
			height: 300px;
		}

		.properties {
			padding: 80px 20px;
		}

		.properties-header {
			margin-bottom: 40px;
		}

		.section-title {
			font-size: 32px;
		}

		.properties-grid {
			gap: 24px;
		}

		.about {
			padding: 80px 20px;
		}

		.about-title {
			font-size: 32px;
		}

		.testimonials {
			padding: 80px 20px;
		}

		.testimonials-grid {
			gap: 24px;
		}

		.contact {
			padding: 80px 20px;
		}

		.contact-title {
			font-size: 32px;
		}

		.contact-form {
			flex-direction: column;
		}

		.footer {
			padding: 60px 20px 40px 20px;
		}

		.footer-container {
			grid-template-columns: 1fr;
			gap: 32px;
		}
	}
</style>
