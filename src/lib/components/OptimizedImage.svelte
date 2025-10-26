<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		src: string;
		alt: string;
		width?: number;
		height?: number;
		class?: string;
		loading?: 'lazy' | 'eager';
		objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
		priority?: boolean;
	}

	let {
		src,
		alt,
		width,
		height,
		class: className = '',
		loading = 'lazy',
		objectFit = 'cover',
		priority = false
	}: Props = $props();

	let imageElement: HTMLImageElement;
	let isLoaded = $state(false);
	let isInView = $state(false);
	let observer: IntersectionObserver;

	onMount(() => {
		// If priority image, load immediately
		if (priority) {
			isInView = true;
			return;
		}

		// Use Intersection Observer for lazy loading
		observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						isInView = true;
						observer.disconnect();
					}
				});
			},
			{
				rootMargin: '50px' // Start loading 50px before image enters viewport
			}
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

<div class="image-wrapper {className}" style:aspect-ratio={width && height ? `${width}/${height}` : undefined}>
	<!-- Blur placeholder -->
	{#if !isLoaded}
		<div class="placeholder" aria-hidden="true"></div>
	{/if}

	<!-- Actual image -->
	{#if isInView || priority}
		<img
			bind:this={imageElement}
			{src}
			{alt}
			{width}
			{height}
			loading={priority ? 'eager' : 'lazy'}
			decoding="async"
			onload={handleLoad}
			class:loaded={isLoaded}
			style:object-fit={objectFit}
		/>
	{:else}
		<img
			bind:this={imageElement}
			src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 {width || 800} {height || 600}'%3E%3C/svg%3E"
			{alt}
			{width}
			{height}
			aria-hidden="true"
		/>
	{/if}
</div>

<style>
	.image-wrapper {
		position: relative;
		overflow: hidden;
		width: 100%;
		height: 100%;
		background: #f0f0f0;
	}

	.placeholder {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			90deg,
			#f0f0f0 0%,
			#e0e0e0 20%,
			#f0f0f0 40%,
			#f0f0f0 100%
		);
		background-size: 200% 100%;
		animation: shimmer 1.5s infinite;
	}

	@keyframes shimmer {
		0% {
			background-position: -200% 0;
		}
		100% {
			background-position: 200% 0;
		}
	}

	img {
		width: 100%;
		height: 100%;
		display: block;
		opacity: 0;
		transition: opacity 0.3s ease-in-out;
	}

	img.loaded {
		opacity: 1;
	}

	img[aria-hidden='true'] {
		opacity: 0;
	}
</style>
