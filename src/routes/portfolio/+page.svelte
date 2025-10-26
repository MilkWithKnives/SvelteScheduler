<script lang="ts">
	import { onMount } from 'svelte';
	import { Motion } from 'svelte-motion';
	import ResponsiveImage from '$lib/components/ResponsiveImage.svelte';
	import BentoGrid from '$lib/components/ui/BentoGrid.svelte';
	import BentoGridItem from '$lib/components/ui/BentoGridItem.svelte';

	let scrollY = $state(0);
	let mouseX = $state(0);
	let mouseY = $state(0);
	let activeFilter = $state('all');

	const projects = [
		{
			id: 1,
			title: 'Luxury Waterfront Estate',
			category: 'real-estate',
			description: 'Premium architectural photography showcasing modern lakefront living',
			image: 'portfolio-1',
			stats: { views: '50K', likes: '2.4K' },
			tags: ['Photography', 'Aerial', 'Twilight']
		},
		{
			id: 2,
			title: 'Forest Retreat Property',
			category: 'real-estate',
			description: 'Stunning aerial perspectives of secluded woodland estate',
			image: 'portfolio-2',
			stats: { views: '45K', likes: '2.1K' },
			tags: ['Drone', 'Nature', 'Luxury']
		},
		{
			id: 3,
			title: 'Contemporary Home Design',
			category: 'architectural',
			description: 'Clean lines and modern aesthetics in residential photography',
			image: 'portfolio-3',
			stats: { views: '38K', likes: '1.8K' },
			tags: ['Interior', 'Modern', 'Design']
		},
		{
			id: 4,
			title: 'Commercial Space',
			category: 'commercial',
			description: 'Professional photography for commercial real estate',
			image: 'portfolio-4',
			stats: { views: '42K', likes: '1.9K' },
			tags: ['Commercial', 'Professional']
		},
		{
			id: 5,
			title: 'Urban Development',
			category: 'commercial',
			description: 'Large-scale property development photography',
			image: 'portfolio-5',
			stats: { views: '55K', likes: '2.6K' },
			tags: ['Urban', 'Development']
		},
		{
			id: 6,
			title: 'Luxury Interior',
			category: 'architectural',
			description: 'High-end interior design photography',
			image: 'portfolio-6',
			stats: { views: '48K', likes: '2.2K' },
			tags: ['Interior', 'Luxury', 'Design']
		}
	];

	const services = [
		{
			title: 'Real Estate Photography',
			description: 'High-resolution interior and exterior shots that make listings stand out',
			icon: '📸',
			price: 'From $199'
		},
		{
			title: 'Aerial Drone Services',
			description: 'FAA-certified drone photography capturing stunning aerial perspectives',
			icon: '🚁',
			price: 'From $299'
		},
		{
			title: 'Twilight Photography',
			description: 'Golden hour and blue hour shots that create emotional connection',
			icon: '🌅',
			price: 'From $249'
		},
		{
			title: 'Virtual Staging',
			description: 'Transform empty spaces into furnished dream homes digitally',
			icon: '🏠',
			price: 'From $149'
		},
		{
			title: '3D Virtual Tours',
			description: 'Immersive walkthroughs that let buyers explore remotely',
			icon: '🎥',
			price: 'From $399'
		},
		{
			title: 'Video Walkthrough',
			description: 'Cinematic property tours with professional editing',
			icon: '📹',
			price: 'From $349'
		}
	];

	const testimonials = [
		{
			quote: "The best real estate photographer I've ever worked with. My listings sell 40% faster since partnering with Full Scope Media.",
			author: 'Sarah Johnson',
			role: 'Keller Williams Realtor',
			rating: 5
		},
		{
			quote: 'Professional, reliable, and the quality is unmatched. The aerial shots are absolutely stunning and really make properties pop.',
			author: 'Michael Chen',
			role: 'Luxury Property Specialist',
			rating: 5
		},
		{
			quote: 'Game changer for my business. The twilight photography is magical and clients always comment on how beautiful the photos are.',
			author: 'Jennifer Martinez',
			role: 'RE/MAX Top Producer',
			rating: 5
		}
	];

	const filteredProjects = $derived(
		activeFilter === 'all'
			? projects
			: projects.filter((p) => p.category === activeFilter)
	);

	onMount(() => {
		const handleScroll = () => {
			scrollY = window.scrollY;
		};

		const handleMouseMove = (e: MouseEvent) => {
			mouseX = e.clientX;
			mouseY = e.clientY;
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		window.addEventListener('mousemove', handleMouseMove, { passive: true });

		return () => {
			window.removeEventListener('scroll', handleScroll);
			window.removeEventListener('mousemove', handleMouseMove);
		};
	});
</script>

<svelte:head>
	<title>Full Scope Media - Professional Real Estate Photography Portfolio | Michigan</title>
	<meta name="description" content="Award-winning real estate photographer specializing in luxury property photography, aerial drone services, and twilight shoots. Serving Michigan realtors and brokers." />
	<meta name="keywords" content="real estate photography, property photographer, aerial drone photography, twilight photography, Michigan real estate, luxury property photography" />
	<meta property="og:title" content="Full Scope Media - Professional Real Estate Photography" />
	<meta property="og:description" content="Stunning real estate photography that sells properties faster. Professional drone, twilight, and interior photography services." />
	<meta property="og:type" content="website" />
	<link rel="canonical" href="https://fullscopemedia.com/portfolio" />

	<!-- Mobile Optimization -->
	<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
	<meta name="theme-color" content="#000000" />

	<!-- Preload critical assets -->
	<link rel="preload" as="image" href="/optimized/portfolio-1-800w.jpg" />
</svelte:head>

<!-- Hero Section with Parallax -->
<section class="hero">
	<div class="hero-bg" style="transform: translateY({scrollY * 0.5}px)">
		<div class="gradient-overlay"></div>
	</div>

	<div class="hero-content">
		<Motion
			initial={{ opacity: 0, y: 30 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8, delay: 0.2 }}
			let:motion
		>
			<h1 use:motion class="hero-title">
				Capturing Spaces<br />
				<span class="gradient-text">That Sell</span>
			</h1>
		</Motion>

		<Motion
			initial={{ opacity: 0, y: 30 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8, delay: 0.4 }}
			let:motion
		>
			<p use:motion class="hero-subtitle">
				Award-winning real estate photography serving Michigan's top realtors and brokers.
				Professional drone, twilight, and architectural photography that makes properties stand out.
			</p>
		</Motion>

		<Motion
			initial={{ opacity: 0, y: 30 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8, delay: 0.6 }}
			let:motion
		>
			<div use:motion class="hero-cta">
				<a href="#contact" class="btn-primary">Book a Shoot</a>
				<a href="#work" class="btn-secondary">View Portfolio</a>
			</div>
		</Motion>

		<!-- Stats -->
		<Motion
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 1, delay: 1 }}
			let:motion
		>
			<div use:motion class="hero-stats">
				<div class="stat">
					<div class="stat-number">1000+</div>
					<div class="stat-label">Properties Shot</div>
				</div>
				<div class="stat">
					<div class="stat-number">98%</div>
					<div class="stat-label">Client Satisfaction</div>
				</div>
				<div class="stat">
					<div class="stat-number">24hr</div>
					<div class="stat-label">Avg Turnaround</div>
				</div>
			</div>
		</Motion>
	</div>

	<!-- Scroll indicator -->
	<div class="scroll-indicator">
		<div class="scroll-mouse"></div>
		<span>Scroll to explore</span>
	</div>
</section>

<!-- Featured Work Section -->
<section id="work" class="work-section">
	<div class="container">
		<Motion
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6 }}
			let:motion
		>
			<div use:motion class="section-header">
				<h2 class="section-title">Featured Work</h2>
				<p class="section-subtitle">A showcase of my best real estate photography projects</p>
			</div>
		</Motion>

		<!-- Filter Tabs -->
		<div class="filter-tabs">
			<button
				class="filter-tab"
				class:active={activeFilter === 'all'}
				onclick={() => activeFilter = 'all'}
			>
				All Projects
			</button>
			<button
				class="filter-tab"
				class:active={activeFilter === 'real-estate'}
				onclick={() => activeFilter = 'real-estate'}
			>
				Real Estate
			</button>
			<button
				class="filter-tab"
				class:active={activeFilter === 'architectural'}
				onclick={() => activeFilter = 'architectural'}
			>
				Architectural
			</button>
			<button
				class="filter-tab"
				class:active={activeFilter === 'commercial'}
				onclick={() => activeFilter = 'commercial'}
			>
				Commercial
			</button>
		</div>

		<!-- Project Grid -->
		<div class="project-grid">
			{#each filteredProjects as project, i (project.id)}
				<Motion
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: i * 0.1 }}
					let:motion
				>
					<div use:motion class="project-card">
						<div class="project-image">
							<ResponsiveImage
								src={project.image}
								alt={project.title}
								class="w-full h-full"
								sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
							/>
							<div class="project-overlay">
								<div class="project-stats">
									<span>👁️ {project.stats.views}</span>
									<span>❤️ {project.stats.likes}</span>
								</div>
							</div>
						</div>
						<div class="project-content">
							<h3 class="project-title">{project.title}</h3>
							<p class="project-description">{project.description}</p>
							<div class="project-tags">
								{#each project.tags as tag}
									<span class="tag">{tag}</span>
								{/each}
							</div>
						</div>
					</div>
				</Motion>
			{/each}
		</div>
	</div>
</section>

<!-- Services Bento Grid -->
<section class="services-section">
	<div class="container">
		<Motion
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6 }}
			let:motion
		>
			<div use:motion class="section-header">
				<h2 class="section-title">Services</h2>
				<p class="section-subtitle">Complete photography solutions for real estate professionals</p>
			</div>
		</Motion>

		<div class="services-grid">
			{#each services as service, i}
				<Motion
					initial={{ opacity: 0, scale: 0.9 }}
					whileInView={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.4, delay: i * 0.1 }}
					let:motion
				>
					<div use:motion class="service-card">
						<div class="service-icon">{service.icon}</div>
						<h3 class="service-title">{service.title}</h3>
						<p class="service-description">{service.description}</p>
						<div class="service-footer">
							<span class="service-price">{service.price}</span>
							<a href="#contact" class="service-link">Learn More →</a>
						</div>
					</div>
				</Motion>
			{/each}
		</div>
	</div>
</section>

<!-- Testimonials -->
<section class="testimonials-section">
	<div class="container">
		<Motion
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6 }}
			let:motion
		>
			<div use:motion class="section-header">
				<h2 class="section-title">Client Love</h2>
				<p class="section-subtitle">Trusted by Michigan's top real estate professionals</p>
			</div>
		</Motion>

		<div class="testimonials-grid">
			{#each testimonials as testimonial, i}
				<Motion
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: i * 0.15 }}
					let:motion
				>
					<div use:motion class="testimonial-card">
						<div class="stars">
							{#each Array(testimonial.rating) as _, i}
								<span class="star">⭐</span>
							{/each}
						</div>
						<p class="testimonial-quote">"{testimonial.quote}"</p>
						<div class="testimonial-author">
							<div class="author-name">{testimonial.author}</div>
							<div class="author-role">{testimonial.role}</div>
						</div>
					</div>
				</Motion>
			{/each}
		</div>
	</div>
</section>

<!-- Contact CTA -->
<section id="contact" class="contact-section">
	<div class="container">
		<Motion
			initial={{ opacity: 0, scale: 0.95 }}
			whileInView={{ opacity: 1, scale: 1 }}
			transition={{ duration: 0.6 }}
			let:motion
		>
			<div use:motion class="contact-card">
				<h2 class="contact-title">Ready to Make Your Listings Stand Out?</h2>
				<p class="contact-subtitle">
					Let's create stunning imagery that sells properties faster.
					Quick turnaround guaranteed.
				</p>
				<div class="contact-buttons">
					<a href="tel:+1234567890" class="btn-primary-large">📞 Call Now</a>
					<a href="mailto:hello@fullscopemedia.com" class="btn-secondary-large">✉️ Email Me</a>
				</div>
				<p class="contact-note">Usually respond within 2 hours • Same-day shoots available</p>
			</div>
		</Motion>
	</div>
</section>

<style>
	/* Global Styles */
	:global(body) {
		background: #000000;
		color: #ffffff;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', sans-serif;
		overflow-x: hidden;
	}

	.container {
		max-width: 1400px;
		margin: 0 auto;
		padding: 0 24px;
	}

	/* Hero Section */
	.hero {
		position: relative;
		min-height: 100vh;
		min-height: 100dvh; /* Mobile viewport height */
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}

	.hero-bg {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
		will-change: transform;
	}

	.gradient-overlay {
		position: absolute;
		inset: 0;
		background: radial-gradient(circle at 50% 50%, transparent 0%, rgba(0, 0, 0, 0.7) 100%);
	}

	.hero-content {
		position: relative;
		z-index: 1;
		text-align: center;
		padding: 0 20px;
		max-width: 1000px;
	}

	.hero-title {
		font-size: clamp(2.5rem, 8vw, 5rem);
		font-weight: 900;
		line-height: 1.1;
		margin: 0 0 24px 0;
		letter-spacing: -0.02em;
	}

	.gradient-text {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.hero-subtitle {
		font-size: clamp(1rem, 2.5vw, 1.25rem);
		line-height: 1.6;
		opacity: 0.9;
		margin: 0 0 40px 0;
		max-width: 700px;
		margin-left: auto;
		margin-right: auto;
	}

	.hero-cta {
		display: flex;
		gap: 16px;
		justify-content: center;
		flex-wrap: wrap;
		margin-bottom: 60px;
	}

	.btn-primary,
	.btn-primary-large {
		padding: 16px 40px;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: white;
		text-decoration: none;
		border-radius: 12px;
		font-weight: 600;
		font-size: clamp(0.875rem, 2vw, 1rem);
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		display: inline-block;
		border: none;
		cursor: pointer;
	}

	.btn-primary-large {
		padding: 20px 48px;
		font-size: 1.125rem;
	}

	.btn-primary:hover,
	.btn-primary-large:hover {
		transform: translateY(-2px);
		box-shadow: 0 20px 40px rgba(102, 126, 234, 0.4);
	}

	.btn-secondary,
	.btn-secondary-large {
		padding: 16px 40px;
		background: rgba(255, 255, 255, 0.1);
		backdrop-filter: blur(10px);
		color: white;
		text-decoration: none;
		border-radius: 12px;
		font-weight: 600;
		font-size: clamp(0.875rem, 2vw, 1rem);
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		border: 1px solid rgba(255, 255, 255, 0.2);
		display: inline-block;
		cursor: pointer;
	}

	.btn-secondary-large {
		padding: 20px 48px;
		font-size: 1.125rem;
	}

	.btn-secondary:hover,
	.btn-secondary-large:hover {
		background: rgba(255, 255, 255, 0.2);
		transform: translateY(-2px);
	}

	.hero-stats {
		display: flex;
		gap: clamp(24px, 5vw, 60px);
		justify-content: center;
		flex-wrap: wrap;
		margin-top: 40px;
	}

	.stat {
		text-align: center;
	}

	.stat-number {
		font-size: clamp(2rem, 4vw, 3rem);
		font-weight: 700;
		background: linear-gradient(135deg, #667eea 0%, #f093fb 100%);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.stat-label {
		font-size: clamp(0.75rem, 1.5vw, 0.875rem);
		opacity: 0.7;
		margin-top: 8px;
	}

	.scroll-indicator {
		position: absolute;
		bottom: 40px;
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		opacity: 0.6;
		animation: bounce 2s infinite;
	}

	@keyframes bounce {
		0%,
		100% {
			transform: translateX(-50%) translateY(0);
		}
		50% {
			transform: translateX(-50%) translateY(-10px);
		}
	}

	.scroll-mouse {
		width: 24px;
		height: 36px;
		border: 2px solid white;
		border-radius: 12px;
		position: relative;
	}

	.scroll-mouse::before {
		content: '';
		position: absolute;
		top: 8px;
		left: 50%;
		transform: translateX(-50%);
		width: 4px;
		height: 8px;
		background: white;
		border-radius: 2px;
		animation: scroll 2s infinite;
	}

	@keyframes scroll {
		0% {
			opacity: 1;
			transform: translateX(-50%) translateY(0);
		}
		100% {
			opacity: 0;
			transform: translateX(-50%) translateY(16px);
		}
	}

	/* Work Section */
	.work-section {
		padding: clamp(60px, 10vw, 120px) 0;
		background: #000000;
	}

	.section-header {
		text-align: center;
		margin-bottom: clamp(40px, 6vw, 80px);
	}

	.section-title {
		font-size: clamp(2rem, 5vw, 3.5rem);
		font-weight: 800;
		margin: 0 0 16px 0;
		letter-spacing: -0.02em;
	}

	.section-subtitle {
		font-size: clamp(1rem, 2vw, 1.25rem);
		opacity: 0.7;
		margin: 0;
	}

	.filter-tabs {
		display: flex;
		gap: 12px;
		justify-content: center;
		margin-bottom: 60px;
		flex-wrap: wrap;
	}

	.filter-tab {
		padding: 12px 24px;
		background: rgba(255, 255, 255, 0.05);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 100px;
		color: white;
		font-weight: 500;
		font-size: clamp(0.875rem, 1.5vw, 1rem);
		cursor: pointer;
		transition: all 0.3s ease;
	}

	.filter-tab:hover {
		background: rgba(255, 255, 255, 0.1);
	}

	.filter-tab.active {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		border-color: transparent;
	}

	.project-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 350px), 1fr));
		gap: clamp(20px, 3vw, 32px);
	}

	.project-card {
		background: rgba(255, 255, 255, 0.02);
		border: 1px solid rgba(255, 255, 255, 0.08);
		border-radius: 20px;
		overflow: hidden;
		transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
		cursor: pointer;
	}

	.project-card:hover {
		transform: translateY(-8px);
		border-color: rgba(102, 126, 234, 0.5);
		box-shadow: 0 20px 60px rgba(102, 126, 234, 0.2);
	}

	.project-image {
		position: relative;
		width: 100%;
		aspect-ratio: 16 / 10;
		overflow: hidden;
	}

	.project-image :global(img) {
		transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.project-card:hover .project-image :global(img) {
		transform: scale(1.05);
	}

	.project-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, transparent 100%);
		opacity: 0;
		transition: opacity 0.3s ease;
		display: flex;
		align-items: flex-end;
		padding: 20px;
	}

	.project-card:hover .project-overlay {
		opacity: 1;
	}

	.project-stats {
		display: flex;
		gap: 16px;
		font-size: 0.875rem;
		font-weight: 500;
	}

	.project-content {
		padding: clamp(16px, 3vw, 24px);
	}

	.project-title {
		font-size: clamp(1.125rem, 2vw, 1.5rem);
		font-weight: 700;
		margin: 0 0 8px 0;
	}

	.project-description {
		font-size: clamp(0.875rem, 1.5vw, 1rem);
		opacity: 0.7;
		margin: 0 0 16px 0;
		line-height: 1.5;
	}

	.project-tags {
		display: flex;
		gap: 8px;
		flex-wrap: wrap;
	}

	.tag {
		padding: 6px 12px;
		background: rgba(102, 126, 234, 0.1);
		border: 1px solid rgba(102, 126, 234, 0.3);
		border-radius: 6px;
		font-size: 0.75rem;
		font-weight: 500;
		color: #667eea;
	}

	/* Services Section */
	.services-section {
		padding: clamp(60px, 10vw, 120px) 0;
		background: linear-gradient(180deg, #000000 0%, #0a0a0a 100%);
	}

	.services-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
		gap: clamp(20px, 3vw, 24px);
	}

	.service-card {
		padding: clamp(24px, 4vw, 40px);
		background: rgba(255, 255, 255, 0.02);
		border: 1px solid rgba(255, 255, 255, 0.08);
		border-radius: 20px;
		transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.service-card:hover {
		background: rgba(255, 255, 255, 0.05);
		border-color: rgba(102, 126, 234, 0.5);
		transform: translateY(-4px);
	}

	.service-icon {
		font-size: clamp(2rem, 5vw, 3rem);
		margin-bottom: 20px;
	}

	.service-title {
		font-size: clamp(1.125rem, 2vw, 1.5rem);
		font-weight: 700;
		margin: 0 0 12px 0;
	}

	.service-description {
		font-size: clamp(0.875rem, 1.5vw, 1rem);
		opacity: 0.7;
		line-height: 1.6;
		margin: 0 0 20px 0;
	}

	.service-footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-top: 20px;
		border-top: 1px solid rgba(255, 255, 255, 0.08);
	}

	.service-price {
		font-weight: 700;
		color: #667eea;
		font-size: clamp(1rem, 2vw, 1.125rem);
	}

	.service-link {
		color: white;
		text-decoration: none;
		font-weight: 500;
		font-size: clamp(0.875rem, 1.5vw, 1rem);
		transition: transform 0.2s ease;
		display: inline-block;
	}

	.service-link:hover {
		transform: translateX(4px);
	}

	/* Testimonials */
	.testimonials-section {
		padding: clamp(60px, 10vw, 120px) 0;
		background: #000000;
	}

	.testimonials-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
		gap: clamp(20px, 3vw, 32px);
	}

	.testimonial-card {
		padding: clamp(24px, 4vw, 40px);
		background: rgba(255, 255, 255, 0.02);
		border: 1px solid rgba(255, 255, 255, 0.08);
		border-radius: 20px;
		transition: all 0.4s ease;
	}

	.testimonial-card:hover {
		transform: translateY(-4px);
		border-color: rgba(102, 126, 234, 0.3);
	}

	.stars {
		margin-bottom: 16px;
	}

	.star {
		font-size: 1.25rem;
	}

	.testimonial-quote {
		font-size: clamp(1rem, 2vw, 1.125rem);
		line-height: 1.7;
		margin: 0 0 24px 0;
		font-style: italic;
		opacity: 0.9;
	}

	.author-name {
		font-weight: 700;
		font-size: clamp(1rem, 2vw, 1.125rem);
		margin-bottom: 4px;
	}

	.author-role {
		opacity: 0.6;
		font-size: clamp(0.875rem, 1.5vw, 1rem);
	}

	/* Contact Section */
	.contact-section {
		padding: clamp(60px, 10vw, 120px) 0;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
	}

	.contact-card {
		text-align: center;
		max-width: 800px;
		margin: 0 auto;
		padding: 0 20px;
	}

	.contact-title {
		font-size: clamp(2rem, 5vw, 3rem);
		font-weight: 800;
		margin: 0 0 20px 0;
		letter-spacing: -0.02em;
	}

	.contact-subtitle {
		font-size: clamp(1rem, 2vw, 1.25rem);
		line-height: 1.6;
		opacity: 0.9;
		margin: 0 0 40px 0;
	}

	.contact-buttons {
		display: flex;
		gap: 16px;
		justify-content: center;
		flex-wrap: wrap;
		margin-bottom: 24px;
	}

	.contact-note {
		font-size: clamp(0.875rem, 1.5vw, 1rem);
		opacity: 0.8;
		margin: 0;
	}

	/* Mobile Optimization */
	@media (max-width: 768px) {
		.hero {
			min-height: calc(100vh - 60px);
		}

		.hero-cta {
			flex-direction: column;
			align-items: stretch;
		}

		.btn-primary,
		.btn-secondary {
			width: 100%;
			text-align: center;
		}

		.project-grid {
			grid-template-columns: 1fr;
		}

		.contact-buttons {
			flex-direction: column;
			align-items: stretch;
		}

		.btn-primary-large,
		.btn-secondary-large {
			width: 100%;
			text-align: center;
		}
	}

	/* Performance Optimizations */
	@media (prefers-reduced-motion: reduce) {
		*,
		*::before,
		*::after {
			animation-duration: 0.01ms !important;
			animation-iteration-count: 1 !important;
			transition-duration: 0.01ms !important;
		}
	}
</style>
