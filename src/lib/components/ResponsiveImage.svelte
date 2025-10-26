<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		src: string; // Base filename like "portfolio-1"
		alt: string;
		width?: number;
		height?: number;
		class?: string;
		sizes?: string;
		priority?: boolean;
		objectFit?: 'cover' | 'contain' | 'fill';
	}

	let {
		src,
		alt,
		width,
		height,
		class: className = '',
		sizes = '(max-width: 640px) 400px, (max-width: 1024px) 800px, (max-width: 1536px) 1200px, 1600px',
		priority = false,
		objectFit = 'cover'
	}: Props = $props();

	let imageElement: HTMLImageElement;
	let isLoaded = $state(false);
	let isInView = $state(false);
	let observer: IntersectionObserver;

	// Generate srcset for responsive images
	const generateSrcSet = (baseSrc: string) => {
		// If it's already an optimized path, use it directly
		if (baseSrc.includes('/optimized/')) {
			const baseName = baseSrc.split('/').pop()?.replace(/\.[^.]+$/, '');
			return `
				/optimized/${baseName}-400w.jpg 400w,
				/optimized/${baseName}-800w.jpg 800w,
				/optimized/${baseName}-1200w.jpg 1200w,
				/optimized/${baseName}-1600w.jpg 1600w
			`.trim();
		}

		// Extract filename without extension
		const baseName = baseSrc.replace(/^\//, '').replace(/\.[^.]+$/, '');

		return `
			/optimized/${baseName}-400w.jpg 400w,
			/optimized/${baseName}-800w.jpg 800w,
			/optimized/${baseName}-1200w.jpg 1200w,
			/optimized/${baseName}-1600w.jpg 1600w
		`.trim();
	};

	const generateWebP = (baseSrc: string) => {
		if (baseSrc.includes('/optimized/')) {
			const baseName = baseSrc.split('/').pop()?.replace(/\.[^.]+$/, '');
			return `/optimized/${baseName}.webp`;
		}
		const baseName = baseSrc.replace(/^\//, '').replace(/\.[^.]+$/, '');
		return `/optimized/${baseName}.webp`;
	};

	const srcset = $derived(generateSrcSet(src));
	const webpSrc = $derived(generateWebP(src));
	const fallbackSrc = $derived(src.includes('/optimized/') ? src : `/optimized/${src.replace(/^\//, '').replace(/\.[^.]+$/, '')}-1600w.jpg`);

	onMount(() => {
		if (priority) {
			isInView = true;
			return;
		}

		observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						isInView = true;
						observer.disconnect();
					}
				});
			},
			{ rootMargin: '50px' }
		);

		if (imageElement) {
			observer.observe(imageElement);
		}

		return () => {
			if (observer) {
				observer.disconnect();
			}
		};
	});

	const handleLoad = () => {
		isLoaded = true;
	};
</script>

<div class="responsive-image-wrapper {className}" style:aspect-ratio={width && height ? `${width}/${height}` : undefined}>
	{#if !isLoaded}
		<div class="shimmer" aria-hidden="true"></div>
	{/if}

	{#if isInView || priority}
		<picture>
			<!-- WebP for modern browsers -->
			<source type="image/webp" srcset={webpSrc} {sizes} />

			<!-- JPEG fallback with responsive sizes -->
			<source type="image/jpeg" {srcset} {sizes} />

			<!-- Final fallback -->
			<img
				bind:this={imageElement}
				src={fallbackSrc}
				{alt}
				{width}
				{height}
				loading={priority ? 'eager' : 'lazy'}
				decoding="async"
				onload={handleLoad}
				class:loaded={isLoaded}
				style:object-fit={objectFit}
			/>
		</picture>
	{:else}
		<img
			bind:this={imageElement}
			src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 {width || 16} {height || 9}'%3E%3C/svg%3E"
			{alt}
			aria-hidden="true"
			style:object-fit={objectFit}
		/>
	{/if}
</div>

<style>
	.responsive-image-wrapper {
		position: relative;
		overflow: hidden;
		width: 100%;
		height: 100%;
		background: #f5f5f5;
	}

	.shimmer {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			90deg,
			#f0f0f0 0%,
			#e8e8e8 20%,
			#f0f0f0 40%,
			#f0f0f0 100%
		);
		background-size: 200% 100%;
		animation: shimmer 1.5s ease-in-out infinite;
	}

	@keyframes shimmer {
		0% {
			background-position: -200% 0;
		}
		100% {
			background-position: 200% 0;
		}
	}

	picture {
		display: block;
		width: 100%;
		height: 100%;
	}

	img {
		width: 100%;
		height: 100%;
		display: block;
		opacity: 0;
		transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
	}

	img.loaded {
		opacity: 1;
	}

	img[aria-hidden='true'] {
		opacity: 0;
	}
</style>
