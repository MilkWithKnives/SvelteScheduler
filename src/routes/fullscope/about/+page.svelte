<script lang="ts">
	import { onMount } from 'svelte';
	import FullScopeHeader from '$lib/components/FullScopeHeader.svelte';
	import FullScopeFooter from '$lib/components/FullScopeFooter.svelte';

	let scrollY = $state(0);

	const team = [
		{
			name: 'Ryan Mitchell',
			role: 'Founder & Lead Photographer',
			bio: 'With over 10 years of experience in architectural photography, Ryan brings a unique artistic vision to every project.'
		},
		{
			name: 'Sarah Chen',
			role: 'Aerial Cinematographer',
			bio: 'FAA-certified drone pilot specializing in luxury real estate and commercial properties.'
		},
		{
			name: 'Marcus Johnson',
			role: 'Video Production Lead',
			bio: 'Award-winning videographer with a passion for storytelling through cinematic property tours.'
		},
		{
			name: 'Emily Rodriguez',
			role: 'Post-Production Director',
			bio: 'Expert in color grading and retouching with an eye for perfection in every detail.'
		}
	];

	const stats = [
		{ number: '5,000+', label: 'Properties Captured' },
		{ number: '300+', label: 'Happy Clients' },
		{ number: '10+', label: 'Years of Excellence' },
		{ number: '24hr', label: 'Average Turnaround' }
	];

	const values = [
		{
			title: 'Excellence',
			description:
				'We never compromise on quality. Every image, every frame is meticulously crafted to perfection.'
		},
		{
			title: 'Innovation',
			description:
				'Staying ahead with cutting-edge technology and creative techniques that set trends in the industry.'
		},
		{
			title: 'Reliability',
			description:
				'Consistent, on-time delivery and professional service you can count on for every project.'
		},
		{
			title: 'Partnership',
			description:
				"Your success is our success. We're invested in helping you close more deals and grow your business."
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
	<title>About — Full Scope Media</title>
</svelte:head>

<div class="luxury-site">
	<FullScopeHeader />

	<!-- Hero -->
	<section class="page-hero">
		<div class="hero-content" style="opacity: {1 - scrollY / 800}">
			<p class="hero-label">About Us</p>
			<h1 class="hero-title">
				Elevating real estate<br />through visual storytelling
			</h1>
			<p class="hero-subtitle">
				Founded in 2015, Full Scope Media has become the premier choice for real estate
				professionals who demand excellence
			</p>
		</div>
	</section>

	<!-- Story -->
	<section class="story">
		<div class="container">
			<div class="story-content">
				<h2 class="story-title">Our Story</h2>
				<div class="story-text">
					<p>
						Full Scope Media was born from a simple observation: real estate marketing deserved
						better. In 2015, founder Ryan Mitchell saw an industry settling for mediocre imagery
						when properties—and the agents selling them—deserved so much more.
					</p>
					<p>
						What started as a one-person operation with a camera and a vision has grown into a
						full-service media production company trusted by Michigan's top real estate
						professionals. Today, our team of specialized photographers, videographers, and drone
						pilots work together to create marketing materials that don't just showcase properties—they
						tell stories that sell.
					</p>
					<p>
						We've photographed everything from cozy starter homes to multi-million dollar estates,
						always bringing the same level of dedication and artistry to every single project. Our
						clients return to us again and again because they know we're not just service
						providers—we're partners invested in their success.
					</p>
				</div>
			</div>
		</div>
	</section>

	<!-- Stats -->
	<section class="stats">
		<div class="container">
			<div class="stats-grid">
				{#each stats as stat, i}
					<div class="stat-item" style="animation-delay: {i * 0.1}s">
						<div class="stat-number">{stat.number}</div>
						<div class="stat-label">{stat.label}</div>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Values -->
	<section class="values">
		<div class="container">
			<div class="section-header">
				<p class="section-label">Our Values</p>
				<h2 class="section-title">What Drives Us</h2>
			</div>

			<div class="values-grid">
				{#each values as value, i}
					<div class="value-card" style="animation-delay: {i * 0.1}s">
						<h3 class="value-title">{value.title}</h3>
						<p class="value-description">{value.description}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Team -->
	<section class="team">
		<div class="container">
			<div class="section-header">
				<p class="section-label">Team</p>
				<h2 class="section-title">Meet Our Experts</h2>
			</div>

			<div class="team-grid">
				{#each team as member, i}
					<div class="team-card" style="animation-delay: {i * 0.1}s">
						<div class="team-photo">
							<div class="placeholder-photo"></div>
						</div>
						<h3 class="team-name">{member.name}</h3>
						<p class="team-role">{member.role}</p>
						<p class="team-bio">{member.bio}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- CTA -->
	<section class="cta">
		<div class="cta-content">
			<h2 class="cta-title">Let's work together</h2>
			<p class="cta-subtitle">Experience the Full Scope Media difference</p>
			<a href="/fullscope/contact" class="btn-primary-large">Get in Touch</a>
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

	/* Story */
	.story {
		padding: 160px 0;
		background: #f5f5f7;
	}

	.story-content {
		max-width: 900px;
		margin: 0 auto;
	}

	.story-title {
		font-size: clamp(40px, 5vw, 64px);
		font-weight: 700;
		margin-bottom: 48px;
		letter-spacing: -0.02em;
	}

	.story-text p {
		font-size: 21px;
		line-height: 1.6;
		color: #a1a1a6;
		margin-bottom: 32px;
	}

	.story-text p:last-child {
		margin-bottom: 0;
	}

	/* Stats */
	.stats {
		padding: 160px 0;
		background: #f5f5f7;
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
	}

	.stats-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
		gap: 60px;
	}

	.stat-item {
		text-align: center;
		animation: fadeInUp 0.6s ease forwards;
		opacity: 0;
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

	.stat-number {
		font-size: clamp(48px, 6vw, 72px);
		font-weight: 700;
		margin-bottom: 16px;
		letter-spacing: -0.02em;
	}

	.stat-label {
		font-size: 17px;
		color: #a1a1a6;
		font-weight: 500;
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
	}

	/* Values */
	.values {
		padding: 160px 0;
		background: #f5f5f7;
	}

	.values-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 40px;
	}

	.value-card {
		padding: 48px;
		background: rgba(255, 255, 255, 0.03);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 24px;
		transition: all 0.3s ease;
		animation: fadeInUp 0.6s ease forwards;
		opacity: 0;
	}

	.value-card:hover {
		border-color: rgba(255, 255, 255, 0.2);
		transform: translateY(-8px);
	}

	.value-title {
		font-size: 32px;
		font-weight: 600;
		margin-bottom: 16px;
	}

	.value-description {
		font-size: 17px;
		line-height: 1.6;
		color: #a1a1a6;
	}

	/* Team */
	.team {
		padding: 160px 0;
		background: #f5f5f7;
	}

	.team-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 48px;
	}

	.team-card {
		text-align: center;
		animation: fadeInUp 0.6s ease forwards;
		opacity: 0;
	}

	.team-photo {
		margin-bottom: 24px;
	}

	.placeholder-photo {
		width: 200px;
		height: 200px;
		margin: 0 auto;
		background: linear-gradient(135deg, #2d2d2f 0%, #3d3d3f 100%);
		border-radius: 50%;
	}

	.team-name {
		font-size: 24px;
		font-weight: 600;
		margin-bottom: 8px;
	}

	.team-role {
		font-size: 15px;
		color: #8e8e93;
		font-weight: 500;
		text-transform: uppercase;
		letter-spacing: 1px;
		margin-bottom: 16px;
	}

	.team-bio {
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

		.stats-grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 40px;
		}

		.values-grid,
		.team-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 480px) {
		.stats-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
