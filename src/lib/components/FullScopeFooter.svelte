<footer class="footer">
	<div class="container">
		<div class="footer-content">
			<div class="footer-brand">
				<h3 class="footer-logo">Full Scope Media</h3>
				<p class="footer-tagline">Premium Real Estate Imagery</p>
			</div>
			<div class="footer-links">
				<a href="/fullscope/services">Services</a>
				<a href="/fullscope/portfolio">Portfolio</a>
				<a href="/fullscope/about">About</a>
				<a href="/fullscope/contact">Contact</a>
			</div>
			<div class="footer-social">
				<a href="https://instagram.com" class="social-link">Instagram</a>
				<a href="https://linkedin.com" class="social-link">LinkedIn</a>
				<a href="https://vimeo.com" class="social-link">Vimeo</a>
			</div>
		</div>
		<div class="footer-bottom">
			<p>© 2025 Full Scope Media. All rights reserved.</p>
		</div>
	</div>
</footer>

<style>
	.container {
		max-width: 1400px;
		margin: 0 auto;
		padding: 0 60px;
	}

	/* Footer */
	.footer {
		background: #f5f5f7;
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

	.footer-links,
	.footer-social {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.footer-links a,
	.footer-social a {
		color: #a1a1a6;
		text-decoration: none;
		font-size: 15px;
		transition: color 0.3s ease;
	}

	.footer-links a:hover,
	.footer-social a:hover {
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
	}
</style>
