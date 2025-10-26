<script lang="ts">
	import { onMount } from 'svelte';
</script>

<svelte:head>
	<title>Terms of Service — ArbitrageHub</title>
	<meta name="description" content="ArbitrageHub Terms of Service - Legal terms and conditions for using our platform" />
</svelte:head>

<div class="legal-page">
	<div class="legal-container">
		<div class="legal-header">
			<a href="/" class="back-link">← Back to Home</a>
			<h1 class="legal-title">Terms of Service</h1>
			<p class="legal-meta">Last updated: October 21, 2025</p>
		</div>

		<div class="legal-content">
			<section class="legal-section">
				<h2>Agreement to Terms</h2>
				<p>
					By accessing and using ArbitrageHub, you agree to be bound by these Terms of Service and
					all applicable laws and regulations. If you do not agree with any of these terms, you are
					prohibited from using this site.
				</p>
			</section>

			<section class="legal-section">
				<h2>Use License</h2>
				<p>
					Permission is granted to temporarily access the materials on ArbitrageHub's website for
					personal, non-commercial transitory viewing only. This is the grant of a license, not a
					transfer of title, and under this license you may not:
				</p>
				<ul>
					<li>Modify or copy the materials</li>
					<li>Use the materials for any commercial purpose or public display</li>
					<li>Attempt to decompile or reverse engineer any software on the website</li>
					<li>Remove any copyright or proprietary notations from the materials</li>
					<li>Transfer the materials to another person or mirror on another server</li>
				</ul>
			</section>

			<section class="legal-section">
				<h2>User Accounts</h2>
				<p>
					When you create an account with us, you must provide accurate, complete, and current
					information. Failure to do so constitutes a breach of the Terms.
				</p>
				<p>You are responsible for:</p>
				<ul>
					<li>Safeguarding the password you use to access the service</li>
					<li>Any activities or actions under your account</li>
					<li>Notifying us immediately upon becoming aware of any breach of security</li>
				</ul>
			</section>

			<section class="legal-section">
				<h2>Prohibited Uses</h2>
				<p>You may not use our service:</p>
				<ul>
					<li>In any way that violates any applicable law or regulation</li>
					<li>To exploit, harm, or attempt to exploit or harm minors</li>
					<li>To transmit any advertising or promotional material</li>
					<li>To impersonate or attempt to impersonate the company or another user</li>
					<li>To engage in any automated use of the system</li>
					<li>To interfere with or disrupt the service or servers</li>
				</ul>
			</section>

			<section class="legal-section">
				<h2>Financial Disclaimer</h2>
				<p>
					ArbitrageHub provides tools and information for arbitrage trading. We are not a financial
					advisor, and nothing on this site should be considered financial advice.
				</p>
				<ul>
					<li>All trading carries risk, and you may lose money</li>
					<li>Past performance does not guarantee future results</li>
					<li>You are solely responsible for your trading decisions</li>
					<li>Always do your own research before making financial decisions</li>
				</ul>
			</section>

			<section class="legal-section">
				<h2>Intellectual Property</h2>
				<p>
					The service and its original content, features, and functionality are owned by
					ArbitrageHub and are protected by international copyright, trademark, patent, trade
					secret, and other intellectual property laws.
				</p>
			</section>

			<section class="legal-section">
				<h2>Termination</h2>
				<p>
					We may terminate or suspend your account and access to the service immediately, without
					prior notice or liability, for any reason, including breach of these Terms.
				</p>
				<p>
					Upon termination, your right to use the service will immediately cease. If you wish to
					terminate your account, you may simply discontinue using the service.
				</p>
			</section>

			<section class="legal-section">
				<h2>Limitation of Liability</h2>
				<p>
					In no event shall ArbitrageHub, its directors, employees, or agents be liable for any
					indirect, incidental, special, consequential, or punitive damages, including loss of
					profits, data, or other intangible losses, resulting from your access to or use of the
					service.
				</p>
			</section>

			<section class="legal-section">
				<h2>Disclaimer</h2>
				<p>
					Your use of the service is at your sole risk. The service is provided on an "AS IS" and
					"AS AVAILABLE" basis without warranties of any kind, either express or implied.
				</p>
			</section>

			<section class="legal-section">
				<h2>Governing Law</h2>
				<p>
					These Terms shall be governed by and construed in accordance with the laws of the United
					States, without regard to its conflict of law provisions.
				</p>
			</section>

			<section class="legal-section">
				<h2>Changes to Terms</h2>
				<p>
					We reserve the right to modify or replace these Terms at any time. We will provide notice
					of any material changes by posting the new Terms on this page with a new "Last updated"
					date.
				</p>
			</section>

			<section class="legal-section">
				<h2>Contact Us</h2>
				<p>If you have any questions about these Terms, please contact us:</p>
				<ul>
					<li>Email: legal@arbitragehub.com</li>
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
