<script lang="ts">
	interface CarouselItem {
		id: string | number;
		title: string;
		description?: string;
		imageUrl?: string;
		category?: string;
	}

	interface Props {
		items: CarouselItem[];
		autoplay?: boolean;
		autoplayDelay?: number;
		showArrows?: boolean;
		showDots?: boolean;
	}

	let {
		items = [],
		autoplay = false,
		autoplayDelay = 5000,
		showArrows = true,
		showDots = true
	}: Props = $props();

	let currentIndex = $state(0);
	let isTransitioning = $state(false);
	let touchStartX = $state(0);
	let touchEndX = $state(0);
	let autoplayInterval: ReturnType<typeof setInterval> | null = null;

	// Auto-play functionality
	$effect(() => {
		if (autoplay && items.length > 1) {
			startAutoplay();
			return () => stopAutoplay();
		}
	});

	function startAutoplay() {
		stopAutoplay();
		autoplayInterval = setInterval(() => {
			nextSlide();
		}, autoplayDelay);
	}

	function stopAutoplay() {
		if (autoplayInterval) {
			clearInterval(autoplayInterval);
			autoplayInterval = null;
		}
	}

	function nextSlide() {
		if (isTransitioning) return;
		isTransitioning = true;
		currentIndex = (currentIndex + 1) % items.length;
		setTimeout(() => (isTransitioning = false), 500);
	}

	function prevSlide() {
		if (isTransitioning) return;
		isTransitioning = true;
		currentIndex = (currentIndex - 1 + items.length) % items.length;
		setTimeout(() => (isTransitioning = false), 500);
	}

	function goToSlide(index: number) {
		if (isTransitioning || index === currentIndex) return;
		isTransitioning = true;
		currentIndex = index;
		setTimeout(() => (isTransitioning = false), 500);
		if (autoplay) startAutoplay();
	}

	// Touch/Swipe handlers
	function handleTouchStart(e: TouchEvent) {
		touchStartX = e.touches[0].clientX;
		stopAutoplay();
	}

	function handleTouchMove(e: TouchEvent) {
		touchEndX = e.touches[0].clientX;
	}

	function handleTouchEnd() {
		const swipeThreshold = 50;
		const diff = touchStartX - touchEndX;

		if (Math.abs(diff) > swipeThreshold) {
			if (diff > 0) {
				nextSlide();
			} else {
				prevSlide();
			}
		}

		if (autoplay) startAutoplay();
	}
</script>

<div
	class="carousel"
	ontouchstart={handleTouchStart}
	ontouchmove={handleTouchMove}
	ontouchend={handleTouchEnd}
	role="region"
	aria-label="Image carousel"
>
	<div class="carousel-inner">
		<div
			class="carousel-track"
			style="transform: translateX(-{currentIndex * 100}%)"
		>
			{#each items as item, index (item.id)}
				<div
					class="carousel-slide"
					class:active={index === currentIndex}
					aria-hidden={index !== currentIndex}
				>
					{#if item.imageUrl}
						<div class="slide-image" style="background-image: url({item.imageUrl})"></div>
					{:else}
						<div class="slide-image placeholder-gradient"></div>
					{/if}
					<div class="slide-content">
						{#if item.category}
							<span class="slide-category">{item.category}</span>
						{/if}
						<h3 class="slide-title">{item.title}</h3>
						{#if item.description}
							<p class="slide-description">{item.description}</p>
						{/if}
					</div>
				</div>
			{/each}
		</div>
	</div>

	{#if showArrows && items.length > 1}
		<button
			class="carousel-arrow carousel-arrow-prev"
			onclick={prevSlide}
			aria-label="Previous slide"
			type="button"
		>
			<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
				<path d="M15 18l-6-6 6-6" />
			</svg>
		</button>
		<button
			class="carousel-arrow carousel-arrow-next"
			onclick={nextSlide}
			aria-label="Next slide"
			type="button"
		>
			<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
				<path d="M9 18l6-6-6-6" />
			</svg>
		</button>
	{/if}

	{#if showDots && items.length > 1}
		<div class="carousel-dots" role="tablist">
			{#each items as item, index}
				<button
					class="carousel-dot"
					class:active={index === currentIndex}
					onclick={() => goToSlide(index)}
					aria-label="Go to slide {index + 1}"
					aria-selected={index === currentIndex}
					role="tab"
					type="button"
				></button>
			{/each}
		</div>
	{/if}
</div>

<style>
	.carousel {
		position: relative;
		width: 100%;
		overflow: hidden;
		border-radius: 20px;
		background: rgba(17, 24, 39, 0.5);
	}

	.carousel-inner {
		position: relative;
		width: 100%;
		overflow: hidden;
	}

	.carousel-track {
		display: flex;
		transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.carousel-slide {
		min-width: 100%;
		position: relative;
		aspect-ratio: 16/9;
	}

	.slide-image {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
	}

	.placeholder-gradient {
		background: linear-gradient(135deg, #1e3a8a 0%, #312e81 50%, #1e1b4b 100%);
	}

	.slide-content {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		padding: 48px;
		background: linear-gradient(to top, rgba(0, 0, 0, 0.95), rgba(0, 0, 0, 0.7), transparent);
		color: white;
		z-index: 2;
	}

	.slide-category {
		display: inline-block;
		padding: 6px 16px;
		background: rgba(59, 130, 246, 0.3);
		border: 1px solid rgba(59, 130, 246, 0.5);
		border-radius: 100px;
		font-size: 12px;
		font-weight: 600;
		letter-spacing: 1px;
		text-transform: uppercase;
		margin-bottom: 16px;
	}

	.slide-title {
		font-size: clamp(24px, 4vw, 48px);
		font-weight: 700;
		margin-bottom: 12px;
		letter-spacing: -0.02em;
	}

	.slide-description {
		font-size: clamp(14px, 2vw, 18px);
		color: rgba(255, 255, 255, 0.8);
		max-width: 600px;
		line-height: 1.6;
	}

	/* Navigation Arrows */
	.carousel-arrow {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		z-index: 10;
		width: 48px;
		height: 48px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: rgba(0, 0, 0, 0.5);
		backdrop-filter: blur(10px);
		border: 1px solid rgba(255, 255, 255, 0.2);
		border-radius: 50%;
		color: white;
		cursor: pointer;
		transition: all 0.3s ease;
		opacity: 0;
	}

	.carousel:hover .carousel-arrow {
		opacity: 1;
	}

	.carousel-arrow:hover {
		background: rgba(59, 130, 246, 0.8);
		border-color: rgba(59, 130, 246, 1);
		transform: translateY(-50%) scale(1.1);
	}

	.carousel-arrow:active {
		transform: translateY(-50%) scale(0.95);
	}

	.carousel-arrow-prev {
		left: 24px;
	}

	.carousel-arrow-next {
		right: 24px;
	}

	/* Dots */
	.carousel-dots {
		position: absolute;
		bottom: 24px;
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		gap: 12px;
		z-index: 10;
	}

	.carousel-dot {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.3);
		border: 2px solid rgba(255, 255, 255, 0.5);
		cursor: pointer;
		transition: all 0.3s ease;
		padding: 0;
	}

	.carousel-dot:hover {
		background: rgba(255, 255, 255, 0.6);
		transform: scale(1.2);
	}

	.carousel-dot.active {
		background: white;
		border-color: white;
		transform: scale(1.3);
	}

	/* Responsive */
	@media (max-width: 768px) {
		.slide-content {
			padding: 32px 24px;
		}

		.carousel-arrow {
			width: 40px;
			height: 40px;
			opacity: 1;
		}

		.carousel-arrow-prev {
			left: 12px;
		}

		.carousel-arrow-next {
			right: 12px;
		}

		.carousel-dots {
			bottom: 16px;
			gap: 8px;
		}

		.carousel-dot {
			width: 10px;
			height: 10px;
		}
	}

	@media (max-width: 480px) {
		.slide-content {
			padding: 24px 16px;
		}

		.slide-category {
			font-size: 10px;
			padding: 4px 12px;
		}
	}
</style>
