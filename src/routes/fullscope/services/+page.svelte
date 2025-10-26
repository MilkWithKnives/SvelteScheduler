<script lang="ts">
	import { onMount } from 'svelte';
	import FullScopeHeader from '$lib/components/FullScopeHeader.svelte';
	import FullScopeFooter from '$lib/components/FullScopeFooter.svelte';

	let scrollY = $state(0);

	const services = [
		{
			title: 'Real Estate Photography',
			description:
				'Capture the essence of every property with stunning, high-resolution imagery that makes listings stand out',
			features: [
				'HDR Interior & Exterior Shots',
				'Twilight Photography',
				'Detail & Lifestyle Imagery',
				'Same-Day Turnaround Available'
			],
			icon: '📸'
		},
		{
			title: 'Aerial Cinematography',
			description:
				'Showcase properties from breathtaking perspectives with FAA-certified drone pilots and cinema-grade equipment',
			features: [
				'4K & 6K Aerial Video',
				'Aerial Photography',
				'Property Boundary Mapping',
				'Neighborhood Context Shots'
			],
			icon: '🚁'
		},
		{
			title: 'Architectural Video',
			description:
				'Cinematic property tours that tell a story and create emotional connections with potential buyers',
			features: [
				'Smooth Gimbal Movements',
				'Professional Color Grading',
				'Licensed Music Integration',
				'Multiple Length Options'
			],
			icon: '🎬'
		},
		{
			title: 'Virtual Staging',
			description:
				'Transform empty spaces into beautifully furnished homes that help buyers envision their future',
			features: [
				'Photorealistic Furniture',
				'Multiple Style Options',
				'Cost-Effective Alternative',
				'Quick 48-Hour Turnaround'
			],
			icon: '🏠'
		},
		{
			title: '3D Walkthroughs',
			description:
				'Immersive digital experiences that allow buyers to explore properties from anywhere in the world',
			features: [
				'Matterport Technology',
				'Dollhouse & Floor Plan Views',
				'Measurement Tools',
				'VR-Ready Output'
			],
			icon: '🔮'
		},
		{
			title: 'Corporate Portraiture',
			description:
				'Professional headshots and team photography that elevate your brand and build trust with clients',
			features: [
				'On-Location or Studio',
				'Consistent Team Branding',
				'Multiple Outfit Changes',
				'Retouching Included'
			],
			icon: '👤'
		}
	];

	const pricingTiers = [
		{
			name: 'Essential',
			price: '$299',
			description: 'Perfect for standard listings',
			features: [
				'25 HDR Photos',
				'Basic Editing',
				'24-Hour Delivery',
				'Online Gallery'
			]
		},
		{
			name: 'Professional',
			price: '$599',
			description: 'Most popular for luxury homes',
			features: [
				'40 HDR Photos',
				'Aerial Photography',
				'Twilight Shots',
				'Virtual Staging (3 rooms)',
				'Same-Day Delivery',
				'Video Walkthrough'
			],
			popular: true
		},
		{
			name: 'Premium',
			price: '$1,299',
			description: 'Complete marketing package',
			features: [
				'Unlimited Photos',
				'Cinematic Video Tour',
				'Drone Video & Photos',
				'3D Matterport Scan',
				'Virtual Staging (Unlimited)',
				'Dedicated Account Manager',
				'Priority Scheduling'
			]
		}
	];

	$effect(() => {
		const handleScroll = () => {
			scrollY = window.scrollY;
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	});
</script>

<svelte:head>
	<title>Services — Full Scope Media</title>
</svelte:head>

<div class="luxury-site">
	<FullScopeHeader />

	<!-- Hero -->
	<section class="page-hero">
		<div class="hero-content" style="opacity: {1 - scrollY / 800}">
			<p class="hero-label">Services</p>
			<h1 class="hero-title">Comprehensive Solutions</h1>
			<p class="hero-subtitle">
				Everything you need to market properties with unmatched visual excellence
			</p>
		</div>
	</section>

	<!-- Services Detail -->
	<section class="services-detail">
		<div class="container">
			{#each services as service, i}
				<div class="service-detail-card" style="animation-delay: {i * 0.1}s">
					<div class="service-icon">{service.icon}</div>
					<div class="service-content">
						<h2 class="service-detail-title">{service.title}</h2>
						<p class="service-detail-description">{service.description}</p>
						<ul class="service-features">
							{#each service.features as feature}
								<li>{feature}</li>
							{/each}
						</ul>
					</div>
				</div>
			{/each}
		</div>
	</section>

	<!-- Pricing -->
	<section class="pricing">
		<div class="container">
			<div class="section-header">
				<p class="section-label">Pricing</p>
				<h2 class="section-title">Transparent Packages</h2>
				<p class="section-subtitle">No hidden fees. Just exceptional value.</p>
			</div>

			<div class="pricing-grid">
				{#each pricingTiers as tier}
					<div class="pricing-card" class:popular={tier.popular}>
						{#if tier.popular}
							<div class="popular-badge">Most Popular</div>
						{/if}
						<h3 class="pricing-name">{tier.name}</h3>
						<div class="pricing-price">{tier.price}</div>
						<p class="pricing-description">{tier.description}</p>
						<ul class="pricing-features">
							{#each tier.features as feature}
								<li>{feature}</li>
							{/each}
						</ul>
						<a href="/fullscope/contact" class="pricing-btn">Get Started</a>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Process -->
	<section class="process">
		<div class="container">
			<div class="section-header">
				<p class="section-label">Process</p>
				<h2 class="section-title">How It Works</h2>
			</div>

			<div class="process-steps">
				<div class="step">
					<div class="step-number">01</div>
					<h3 class="step-title">Book Online</h3>
					<p class="step-description">
						Choose your package and schedule a session through our simple booking system
					</p>
				</div>

				<div class="step">
					<div class="step-number">02</div>
					<h3 class="step-title">Professional Shoot</h3>
					<p class="step-description">
						Our team arrives on-site with state-of-the-art equipment and captures every detail
					</p>
				</div>

				<div class="step">
					<div class="step-number">03</div>
					<h3 class="step-title">Expert Editing</h3>
					<p class="step-description">
						Each image and video is professionally edited to perfection in our studio
					</p>
				</div>

				<div class="step">
					<div class="step-number">04</div>
					<h3 class="step-title">Fast Delivery</h3>
					<p class="step-description">
						Receive all assets within 24 hours via secure online gallery with download options
					</p>
				</div>
			</div>
		</div>
	</section>

	<!-- CTA -->
	<section class="cta">
		<div class="cta-content">
			<h2 class="cta-title">Ready to get started?</h2>
			<p class="cta-subtitle">Book your session today</p>
			<a href="/fullscope/contact" class="btn-primary-large">Contact Us</a>
		</div>
	</section>

	<FullScopeFooter />
</div>

<style>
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

	/* Page Hero */
	.page-hero {
		padding: 200px 40px 120px;
		text-align: center;
		background: #f5f5f7;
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

	.hero-subtitle {
		font-size: clamp(18px, 2vw, 24px);
		font-weight: 400;
		color: #a1a1a6;
		line-height: 1.5;
		max-width: 800px;
		margin: 0 auto;
	}

	/* Services Detail */
	.services-detail {
		padding: 120px 0;
		background: #f5f5f7;
	}

	.service-detail-card {
		display: grid;
		grid-template-columns: 100px 1fr;
		gap: 60px;
		padding: 80px 0;
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
		animation: fadeInUp 0.6s ease forwards;
		opacity: 0;
	}

	.service-detail-card:last-child {
		border-bottom: none;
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

	.service-icon {
		font-size: 60px;
		line-height: 1;
	}

	.service-content {
		max-width: 900px;
	}

	.service-detail-title {
		font-size: 40px;
		font-weight: 700;
		margin-bottom: 24px;
		letter-spacing: -0.02em;
	}

	.service-detail-description {
		font-size: 21px;
		line-height: 1.6;
		color: #a1a1a6;
		margin-bottom: 40px;
	}

	.service-features {
		list-style: none;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 20px;
	}

	.service-features li {
		font-size: 17px;
		color: #f5f5f7;
		padding-left: 28px;
		position: relative;
	}

	.service-features li::before {
		content: '✓';
		position: absolute;
		left: 0;
		color: #1d1d1f;
		font-weight: 600;
	}

	/* Section Headers */
	.section-header {
		margin-bottom: 80px;
		text-align: center;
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
		color: #f5f5f7;
		margin-bottom: 16px;
	}

	.section-subtitle {
		font-size: 21px;
		color: #a1a1a6;
	}

	/* Pricing */
	.pricing {
		padding: 160px 0;
		background: #f5f5f7;
	}

	.pricing-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
		gap: 32px;
	}

	.pricing-card {
		background: rgba(255, 255, 255, 0.03);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 24px;
		padding: 48px;
		position: relative;
		transition: all 0.3s ease;
	}

	.pricing-card:hover {
		border-color: rgba(255, 255, 255, 0.2);
		transform: translateY(-8px);
	}

	.pricing-card.popular {
		border-color: #ffffff;
		background: rgba(255, 255, 255, 0.05);
	}

	.popular-badge {
		position: absolute;
		top: -16px;
		left: 50%;
		transform: translateX(-50%);
		background: #ffffff;
		color: #000000;
		padding: 6px 20px;
		border-radius: 100px;
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}

	.pricing-name {
		font-size: 24px;
		font-weight: 600;
		margin-bottom: 16px;
	}

	.pricing-price {
		font-size: 56px;
		font-weight: 700;
		margin-bottom: 16px;
		letter-spacing: -0.02em;
	}

	.pricing-description {
		font-size: 17px;
		color: #a1a1a6;
		margin-bottom: 32px;
	}

	.pricing-features {
		list-style: none;
		padding: 0;
		margin-bottom: 40px;
	}

	.pricing-features li {
		font-size: 17px;
		color: #f5f5f7;
		padding: 12px 0;
		padding-left: 28px;
		position: relative;
		border-bottom: 1px solid rgba(255, 255, 255, 0.05);
	}

	.pricing-features li:last-child {
		border-bottom: none;
	}

	.pricing-features li::before {
		content: '✓';
		position: absolute;
		left: 0;
		color: #1d1d1f;
		font-weight: 600;
	}

	.pricing-btn {
		display: block;
		width: 100%;
		padding: 16px;
		background: #ffffff;
		color: #000000;
		border-radius: 100px;
		font-size: 17px;
		font-weight: 600;
		text-align: center;
		text-decoration: none;
		transition: all 0.3s ease;
	}

	.pricing-btn:hover {
		background: #f5f5f7;
		transform: translateY(-2px);
	}

	/* Process */
	.process {
		padding: 160px 0;
		background: #f5f5f7;
	}

	.process-steps {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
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

	/* CTA */
	.cta {
		padding: 200px 40px;
		background: #f5f5f7;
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

	/* Responsive */
	@media (max-width: 768px) {
		.container {
			padding: 0 24px;
		}

		.service-detail-card {
			grid-template-columns: 1fr;
			gap: 24px;
		}

		.service-icon {
			font-size: 48px;
		}

		.pricing-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 480px) {
	}
</style>
