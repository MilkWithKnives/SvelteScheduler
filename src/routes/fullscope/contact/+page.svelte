<script lang="ts">
	import { onMount } from 'svelte';
	import FullScopeHeader from '$lib/components/FullScopeHeader.svelte';
	import FullScopeFooter from '$lib/components/FullScopeFooter.svelte';

	let scrollY = $state(0);
	let formData = $state({
		name: '',
		email: '',
		phone: '',
		propertyType: '',
		service: '',
		address: '',
		message: ''
	});
	let isSubmitting = $state(false);
	let submitStatus = $state<'idle' | 'success' | 'error'>('idle');

	const propertyTypes = ['Residential', 'Commercial', 'Land', 'Multi-Family'];

	const services = [
		'Photography Only',
		'Video Only',
		'Aerial (Drone)',
		'Photography + Video',
		'Full Marketing Package',
		'Virtual Staging',
		'3D Tour'
	];

	$effect(() => {
		const handleScroll = () => {
			scrollY = window.scrollY;
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	});

	async function handleSubmit(e: Event) {
		e.preventDefault();
		isSubmitting = true;

		// Simulate form submission
		await new Promise((resolve) => setTimeout(resolve, 1500));

		submitStatus = 'success';
		isSubmitting = false;

		// Reset form
		formData = {
			name: '',
			email: '',
			phone: '',
			propertyType: '',
			service: '',
			address: '',
			message: ''
		};

		// Reset success message after 5 seconds
		setTimeout(() => {
			submitStatus = 'idle';
		}, 5000);
	}
</script>

<svelte:head>
	<title>Contact — Full Scope Media</title>
</svelte:head>

<div class="luxury-site">
	<FullScopeHeader />

	<!-- Hero -->
	<section class="page-hero">
		<div class="hero-content" style="opacity: {1 - scrollY / 800}">
			<p class="hero-label">Contact</p>
			<h1 class="hero-title">Let's get started</h1>
			<p class="hero-subtitle">
				Book your session or get a custom quote for your next project
			</p>
		</div>
	</section>

	<!-- Contact Form -->
	<section class="contact-section">
		<div class="container">
			<div class="contact-grid">
				<!-- Form -->
				<div class="form-container">
					<form class="contact-form" onsubmit={handleSubmit}>
						<div class="form-group">
							<label for="name">Full Name</label>
							<input
								type="text"
								id="name"
								bind:value={formData.name}
								required
								placeholder="John Doe"
							/>
						</div>

						<div class="form-row">
							<div class="form-group">
								<label for="email">Email</label>
								<input
									type="email"
									id="email"
									bind:value={formData.email}
									required
									placeholder="john@example.com"
								/>
							</div>

							<div class="form-group">
								<label for="phone">Phone</label>
								<input
									type="tel"
									id="phone"
									bind:value={formData.phone}
									required
									placeholder="(555) 123-4567"
								/>
							</div>
						</div>

						<div class="form-row">
							<div class="form-group">
								<label for="propertyType">Property Type</label>
								<select id="propertyType" bind:value={formData.propertyType} required>
									<option value="">Select type...</option>
									{#each propertyTypes as type}
										<option value={type}>{type}</option>
									{/each}
								</select>
							</div>

							<div class="form-group">
								<label for="service">Service Needed</label>
								<select id="service" bind:value={formData.service} required>
									<option value="">Select service...</option>
									{#each services as service}
										<option value={service}>{service}</option>
									{/each}
								</select>
							</div>
						</div>

						<div class="form-group">
							<label for="address">Property Address</label>
							<input
								type="text"
								id="address"
								bind:value={formData.address}
								placeholder="123 Main St, Grand Rapids, MI 49503"
							/>
						</div>

						<div class="form-group">
							<label for="message">Additional Details</label>
							<textarea
								id="message"
								bind:value={formData.message}
								rows="5"
								placeholder="Tell us more about your project..."
							></textarea>
						</div>

						<button type="submit" class="submit-btn" disabled={isSubmitting}>
							{#if isSubmitting}
								Sending...
							{:else}
								Send Message
							{/if}
						</button>

						{#if submitStatus === 'success'}
							<div class="success-message">
								Thank you! We'll be in touch within 24 hours.
							</div>
						{/if}
					</form>
				</div>

				<!-- Contact Info -->
				<div class="info-container">
					<div class="info-card">
						<h3 class="info-title">Get In Touch</h3>
						<div class="info-items">
							<div class="info-item">
								<div class="info-icon">📧</div>
								<div>
									<p class="info-label">Email</p>
									<a href="mailto:hello@fullscopemedia.com" class="info-value"
										>hello@fullscopemedia.com</a
									>
								</div>
							</div>

							<div class="info-item">
								<div class="info-icon">📞</div>
								<div>
									<p class="info-label">Phone</p>
									<a href="tel:+15551234567" class="info-value">(555) 123-4567</a>
								</div>
							</div>

							<div class="info-item">
								<div class="info-icon">📍</div>
								<div>
									<p class="info-label">Location</p>
									<p class="info-value">Grand Rapids, Michigan</p>
								</div>
							</div>

							<div class="info-item">
								<div class="info-icon">⏰</div>
								<div>
									<p class="info-label">Hours</p>
									<p class="info-value">Mon-Fri: 8am - 6pm<br />Sat: 9am - 3pm</p>
								</div>
							</div>
						</div>
					</div>

					<div class="info-card">
						<h3 class="info-title">Quick Response</h3>
						<p class="info-text">
							We typically respond to all inquiries within 2-4 hours during business hours. For
							urgent requests, please call us directly.
						</p>
					</div>

					<div class="info-card">
						<h3 class="info-title">Service Area</h3>
						<p class="info-text">
							We proudly serve all of West Michigan including Grand Rapids, Ann Arbor, Detroit,
							Traverse City, and surrounding areas. Travel to other regions available upon
							request.
						</p>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- FAQ -->
	<section class="faq">
		<div class="container">
			<div class="section-header">
				<p class="section-label">FAQ</p>
				<h2 class="section-title">Common Questions</h2>
			</div>

			<div class="faq-grid">
				<div class="faq-item">
					<h3 class="faq-question">How far in advance should I book?</h3>
					<p class="faq-answer">
						We recommend booking 3-5 days in advance, though we often accommodate same-day or
						next-day requests based on availability.
					</p>
				</div>

				<div class="faq-item">
					<h3 class="faq-question">What's your turnaround time?</h3>
					<p class="faq-answer">
						Standard turnaround is 24 hours for photos and 48-72 hours for video. Rush delivery
						available for an additional fee.
					</p>
				</div>

				<div class="faq-item">
					<h3 class="faq-question">Do you offer twilight photography?</h3>
					<p class="faq-answer">
						Yes! Twilight shoots are included in our Professional and Premium packages, or can be
						added to any package.
					</p>
				</div>

				<div class="faq-item">
					<h3 class="faq-question">Can I request specific shots or styles?</h3>
					<p class="faq-answer">
						Absolutely. We encourage clients to share examples and preferences to ensure we
						capture exactly what you envision.
					</p>
				</div>
			</div>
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

	/* Contact Section */
	.contact-section {
		padding: 120px 0 160px;
		background: #f5f5f7;
	}

	.contact-grid {
		display: grid;
		grid-template-columns: 1.5fr 1fr;
		gap: 80px;
	}

	/* Form */
	.contact-form {
		display: flex;
		flex-direction: column;
		gap: 24px;
	}

	.form-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 24px;
	}

	.form-group {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.form-group label {
		font-size: 15px;
		font-weight: 500;
		color: #f5f5f7;
	}

	.form-group input,
	.form-group select,
	.form-group textarea {
		padding: 16px 20px;
		background: rgba(255, 255, 255, 0.05);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 12px;
		color: #1d1d1f;
		font-size: 17px;
		font-family: inherit;
		transition: all 0.3s ease;
	}

	.form-group input:focus,
	.form-group select:focus,
	.form-group textarea:focus {
		outline: none;
		border-color: rgba(255, 255, 255, 0.3);
		background: rgba(255, 255, 255, 0.08);
	}

	.form-group input::placeholder,
	.form-group textarea::placeholder {
		color: #6e6e73;
	}

	.form-group select {
		cursor: pointer;
	}

	.form-group textarea {
		resize: vertical;
		min-height: 120px;
	}

	.submit-btn {
		padding: 18px 40px;
		background: #ffffff;
		color: #000000;
		border: none;
		border-radius: 100px;
		font-size: 17px;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.3s ease;
		margin-top: 16px;
	}

	.submit-btn:hover:not(:disabled) {
		background: #f5f5f7;
		transform: translateY(-2px);
		box-shadow: 0 10px 40px rgba(255, 255, 255, 0.15);
	}

	.submit-btn:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.success-message {
		padding: 16px 24px;
		background: rgba(52, 199, 89, 0.1);
		border: 1px solid rgba(52, 199, 89, 0.3);
		border-radius: 12px;
		color: #34c759;
		text-align: center;
		font-weight: 500;
	}

	/* Info Cards */
	.info-container {
		display: flex;
		flex-direction: column;
		gap: 24px;
	}

	.info-card {
		padding: 40px;
		background: rgba(255, 255, 255, 0.03);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 24px;
	}

	.info-title {
		font-size: 24px;
		font-weight: 600;
		margin-bottom: 24px;
	}

	.info-items {
		display: flex;
		flex-direction: column;
		gap: 24px;
	}

	.info-item {
		display: flex;
		gap: 16px;
	}

	.info-icon {
		font-size: 24px;
		line-height: 1;
	}

	.info-label {
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 1px;
		text-transform: uppercase;
		color: #8e8e93;
		margin-bottom: 4px;
	}

	.info-value {
		font-size: 17px;
		color: #f5f5f7;
		text-decoration: none;
		line-height: 1.5;
	}

	.info-value:hover {
		color: #1d1d1f;
	}

	.info-text {
		font-size: 17px;
		line-height: 1.6;
		color: #a1a1a6;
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

	/* FAQ */
	.faq {
		padding: 160px 0;
		background: #f5f5f7;
		border-top: 1px solid rgba(255, 255, 255, 0.1);
	}

	.faq-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
		gap: 48px;
	}

	.faq-item {
		padding: 40px;
		background: rgba(255, 255, 255, 0.03);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 24px;
		transition: all 0.3s ease;
	}

	.faq-item:hover {
		border-color: rgba(255, 255, 255, 0.2);
		transform: translateY(-4px);
	}

	.faq-question {
		font-size: 21px;
		font-weight: 600;
		margin-bottom: 16px;
	}

	.faq-answer {
		font-size: 17px;
		line-height: 1.6;
		color: #a1a1a6;
	}

	/* Responsive */
	@media (max-width: 968px) {
		.contact-grid {
			grid-template-columns: 1fr;
			gap: 60px;
		}

		.faq-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 768px) {
		.container {
			padding: 0 24px;
		}

		.form-row {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 480px) {
	}
</style>
