<script lang="ts">
	import { onMount } from 'svelte';
	import Carousel from '$lib/components/Carousel.svelte';
	import FullScopeHeader from '$lib/components/FullScopeHeader.svelte';
	import FullScopeFooter from '$lib/components/FullScopeFooter.svelte';

	let selectedCategory = $state('all');
	let scrollY = $state(0);

	const categories = ['all', 'residential', 'commercial', 'aerial', 'video'];

	// Featured carousel items
	const featuredItems = [
		{
			id: 'featured-1',
			title: 'Luxury Waterfront Estate',
			description: 'Stunning 8,500 sq ft modern masterpiece on Lake Michigan',
			category: 'Featured Project',
			imageUrl: ''
		},
		{
			id: 'featured-2',
			title: 'Downtown Penthouse',
			description: 'Exclusive high-rise living with panoramic city views',
			category: 'Featured Project',
			imageUrl: ''
		},
		{
			id: 'featured-3',
			title: 'Historic Mansion Restoration',
			description: '1920s estate meticulously restored to original grandeur',
			category: 'Featured Project',
			imageUrl: ''
		},
		{
			id: 'featured-4',
			title: 'Modern Commercial Complex',
			description: 'Award-winning architectural photography',
			category: 'Featured Project',
			imageUrl: ''
		}
	];

	const portfolioItems = [
		{
			id: 1,
			category: 'residential',
			title: 'Modern Lakefront Estate',
			location: 'Grand Rapids, MI',
			type: 'Luxury Residential'
		},
		{
			id: 2,
			category: 'aerial',
			title: 'Downtown Development',
			location: 'Detroit, MI',
			type: 'Aerial Photography'
		},
		{
			id: 3,
			category: 'commercial',
			title: 'Corporate Headquarters',
			location: 'Ann Arbor, MI',
			type: 'Commercial Space'
		},
		{
			id: 4,
			category: 'video',
			title: 'Penthouse Tour',
			location: 'Birmingham, MI',
			type: 'Cinematic Video'
		},
		{
			id: 5,
			category: 'residential',
			title: 'Historic Restoration',
			location: 'East Grand Rapids, MI',
			type: 'Luxury Residential'
		},
		{
			id: 6,
			category: 'aerial',
			title: 'Waterfront Properties',
			location: 'Traverse City, MI',
			type: 'Aerial Photography'
		},
		{
			id: 7,
			category: 'commercial',
			title: 'Mixed-Use Development',
			location: 'Grand Rapids, MI',
			type: 'Commercial Space'
		},
		{
			id: 8,
			category: 'video',
			title: 'Resort Showcase',
			location: 'Mackinac Island, MI',
			type: 'Cinematic Video'
		}
	];

	$effect(() => {
		const handleScroll = () => {
			scrollY = window.scrollY;
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	});

	const filteredItems = $derived(
		selectedCategory === 'all'
			? portfolioItems
			: portfolioItems.filter((item) => item.category === selectedCategory)
	);
</script>

<svelte:head>
	<title>Portfolio — Full Scope Media</title>
</svelte:head>

<div class="luxury-site">
	<FullScopeHeader />

	<!-- Hero -->
	<section class="page-hero">
		<div class="hero-content" style="opacity: {1 - scrollY / 800}">
			<p class="hero-label">Portfolio</p>
			<h1 class="hero-title">Our Work</h1>
			<p class="hero-subtitle">
				Showcasing exceptional properties through world-class imagery
			</p>
		</div>
	</section>

	<!-- Featured Carousel -->
	<section class="featured-carousel-section">
		<div class="container">
			<h2 class="section-heading">Featured Projects</h2>
			<Carousel
				items={featuredItems}
				autoplay={true}
				autoplayDelay={6000}
				showArrows={true}
				showDots={true}
			/>
		</div>
	</section>

	<!-- Filter -->
	<section class="filter-section">
		<div class="container">
			<div class="filter-tabs">
				{#each categories as category}
					<button
						class="filter-tab"
						class:active={selectedCategory === category}
						onclick={() => (selectedCategory = category)}
					>
						{category.charAt(0).toUpperCase() + category.slice(1)}
					</button>
				{/each}
			</div>
		</div>
	</section>

	<!-- Portfolio Grid -->
	<section class="portfolio-grid-section">
		<div class="container">
			<div class="portfolio-grid">
				{#each filteredItems as item, i}
					<div class="portfolio-item" style="animation-delay: {i * 0.05}s">
						<div class="portfolio-image">
							<div class="placeholder-image portfolio-{item.category}"></div>
						</div>
						<div class="portfolio-info">
							<p class="portfolio-type">{item.type}</p>
							<h3 class="portfolio-title">{item.title}</h3>
							<p class="portfolio-location">{item.location}</p>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- CTA -->
	<section class="cta">
		<div class="cta-content">
			<h2 class="cta-title">Start your project</h2>
			<p class="cta-subtitle">Let's create something extraordinary together</p>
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
		max-width: 700px;
		margin: 0 auto;
	}

	/* Featured Carousel */
	.featured-carousel-section {
		padding: 80px 0 100px;
		background: #f5f5f7;
	}

	.section-heading {
		font-size: clamp(32px, 4vw, 48px);
		font-weight: 700;
		margin-bottom: 48px;
		text-align: center;
		letter-spacing: -0.02em;
	}

	/* Filter */
	.filter-section {
		padding: 60px 0;
		background: #f5f5f7;
	}

	.filter-tabs {
		display: flex;
		justify-content: center;
		gap: 16px;
		flex-wrap: wrap;
	}

	.filter-tab {
		padding: 12px 32px;
		background: transparent;
		border: 1px solid rgba(255, 255, 255, 0.2);
		border-radius: 100px;
		color: #a1a1a6;
		font-size: 17px;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.3s ease;
	}

	.filter-tab:hover {
		border-color: rgba(255, 255, 255, 0.4);
		color: #1d1d1f;
	}

	.filter-tab.active {
		background: #ffffff;
		color: #000000;
		border-color: #ffffff;
	}

	/* Portfolio Grid */
	.portfolio-grid-section {
		padding: 60px 0 160px;
		background: #f5f5f7;
	}

	.portfolio-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
		gap: 24px;
	}

	.portfolio-item {
		position: relative;
		overflow: hidden;
		border-radius: 16px;
		cursor: pointer;
		aspect-ratio: 16/10;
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

	.portfolio-image {
		position: relative;
		width: 100%;
		height: 100%;
		overflow: hidden;
	}

	.placeholder-image {
		width: 100%;
		height: 100%;
		transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.portfolio-residential {
		background: linear-gradient(135deg, #2d2d2f 0%, #3d3d3f 50%, #2d2d2f 100%);
	}

	.portfolio-aerial {
		background: linear-gradient(135deg, #1a1a1c 0%, #2a2a2c 100%);
	}

	.portfolio-commercial {
		background: linear-gradient(135deg, #252527 0%, #353537 100%);
	}

	.portfolio-video {
		background: linear-gradient(135deg, #1f1f21 0%, #2f2f31 100%);
	}

	.portfolio-item:hover .placeholder-image {
		transform: scale(1.05);
	}

	.portfolio-info {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		padding: 40px;
		background: linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent);
	}

	.portfolio-type {
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 1px;
		text-transform: uppercase;
		color: #8e8e93;
		margin-bottom: 8px;
	}

	.portfolio-title {
		font-size: 24px;
		font-weight: 600;
		margin-bottom: 8px;
		color: #1d1d1f;
	}

	.portfolio-location {
		font-size: 15px;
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

		.portfolio-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
