<script lang="ts">
	import { onMount } from 'svelte';
</script>

<svelte:head>
	<title>Privacy Policy — ArbitrageHub</title>
	<meta name="description" content="ArbitrageHub Privacy Policy - How we collect, use, and protect your data" />
</svelte:head>

<div class="legal-page">
	<div class="legal-container">
		<div class="legal-header">
			<a href="/" class="back-link">← Back to Home</a>
			<h1 class="legal-title">Privacy Policy</h1>
			<p class="legal-meta">Last updated: October 21, 2025</p>
		</div>

		<div class="legal-content">
			<section class="legal-section">
				<h2>Introduction</h2>
				<p>
					At ArbitrageHub, we take your privacy seriously. This Privacy Policy explains how we
					collect, use, disclose, and safeguard your information when you visit our website or use
					our services.
				</p>
			</section>

			<section class="legal-section">
				<h2>Information We Collect</h2>
				<h3>Personal Information</h3>
				<p>We may collect personal information that you voluntarily provide to us when you:</p>
				<ul>
					<li>Register for an account</li>
					<li>Use our scheduling or arbitrage tools</li>
					<li>Subscribe to our newsletter</li>
					<li>Contact us for support</li>
				</ul>

				<h3>Automatically Collected Information</h3>
				<p>When you visit our website, we automatically collect certain information including:</p>
				<ul>
					<li>IP address and browser type</li>
					<li>Device information</li>
					<li>Usage data and analytics</li>
					<li>Cookies and similar technologies</li>
				</ul>
			</section>

			<section class="legal-section">
				<h2>How We Use Your Information</h2>
				<p>We use the information we collect to:</p>
				<ul>
					<li>Provide, maintain, and improve our services</li>
					<li>Process your transactions and manage your account</li>
					<li>Send you updates, marketing communications, and promotional materials</li>
					<li>Respond to your inquiries and provide customer support</li>
					<li>Monitor and analyze usage and trends</li>
					<li>Detect, prevent, and address technical issues and security threats</li>
				</ul>
			</section>

			<section class="legal-section">
				<h2>Data Security</h2>
				<p>
					We implement appropriate technical and organizational security measures to protect your
					personal information. However, no method of transmission over the Internet is 100% secure,
					and we cannot guarantee absolute security.
				</p>
			</section>

			<section class="legal-section">
				<h2>Cookies and Tracking Technologies</h2>
				<p>
					We use cookies and similar tracking technologies to track activity on our website and
					store certain information. You can instruct your browser to refuse all cookies or to
					indicate when a cookie is being sent.
				</p>
			</section>

			<section class="legal-section">
				<h2>Third-Party Services</h2>
				<p>
					We may employ third-party companies and individuals to facilitate our service, provide the
					service on our behalf, or assist us in analyzing how our service is used. These third
					parties have access to your personal information only to perform these tasks on our behalf.
				</p>
			</section>

			<section class="legal-section">
				<h2>Your Rights</h2>
				<p>You have the right to:</p>
				<ul>
					<li>Access, update, or delete your personal information</li>
					<li>Object to processing of your personal information</li>
					<li>Request restriction of processing your personal information</li>
					<li>Data portability</li>
					<li>Withdraw consent</li>
				</ul>
			</section>

			<section class="legal-section">
				<h2>Children's Privacy</h2>
				<p>
					Our service does not address anyone under the age of 13. We do not knowingly collect
					personally identifiable information from children under 13.
				</p>
			</section>

			<section class="legal-section">
				<h2>Changes to This Privacy Policy</h2>
				<p>
					We may update our Privacy Policy from time to time. We will notify you of any changes by
					posting the new Privacy Policy on this page and updating the "Last updated" date.
				</p>
			</section>

			<section class="legal-section">
				<h2>Contact Us</h2>
				<p>If you have any questions about this Privacy Policy, please contact us:</p>
				<ul>
					<li>Email: privacy@arbitragehub.com</li>
					<li>Website: https://arbitragehub.com/contact</li>
				</ul>
			</section>
		</div>
	</div>
</div>

<style>
	.legal-page {
		min-height: 100vh;
		padding: 120px 20px 80px;
	}

	.legal-container {
		max-width: 800px;
		margin: 0 auto;
	}

	.legal-header {
		margin-bottom: 60px;
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		color: rgba(59, 130, 246, 1);
		text-decoration: none;
		font-weight: 500;
		margin-bottom: 32px;
		transition: all 0.2s ease;
	}

	.back-link:hover {
		transform: translateX(-4px);
	}

	.legal-title {
		font-size: clamp(36px, 5vw, 56px);
		font-weight: 700;
		color: white;
		margin-bottom: 16px;
		letter-spacing: -0.02em;
	}

	.legal-meta {
		color: rgba(255, 255, 255, 0.5);
		font-size: 14px;
	}

	.legal-content {
		color: rgba(255, 255, 255, 0.8);
		line-height: 1.8;
	}

	.legal-section {
		margin-bottom: 48px;
		padding: 32px;
		background: rgba(31, 41, 55, 0.4);
		backdrop-filter: blur(10px);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 16px;
	}

	.legal-section h2 {
		font-size: 28px;
		font-weight: 600;
		color: white;
		margin-bottom: 20px;
		letter-spacing: -0.01em;
	}

	.legal-section h3 {
		font-size: 20px;
		font-weight: 600;
		color: rgba(255, 255, 255, 0.9);
		margin-top: 24px;
		margin-bottom: 12px;
	}

	.legal-section p {
		margin-bottom: 16px;
	}

	.legal-section ul {
		margin: 16px 0;
		padding-left: 24px;
	}

	.legal-section li {
		margin-bottom: 12px;
		color: rgba(255, 255, 255, 0.7);
	}

	@media (max-width: 768px) {
		.legal-page {
			padding: 100px 16px 60px;
		}

		.legal-section {
			padding: 24px;
		}

		.legal-title {
			font-size: 32px;
		}
	}
</style>
